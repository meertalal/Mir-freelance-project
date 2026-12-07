<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261207100000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Seed default pricing plans after the pricing table has been created.';
    }

    public function up(Schema $schema): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');
        $plans = [
            [
                'starter-plan', 'website', 'Starter Plan', 'Essential tools for small businesses.',
                199, '', '/ month', '', '', false,
                ['POS system', 'Inventory management', 'Sales analytics', 'Customer management', 'Standard support'],
                'Get Started',
            ],
            [
                'professional-plan', 'website', 'Professional Plan', 'For growing businesses ready to scale.',
                499, '', '/ month', '', 'Most Popular', true,
                ['Everything in Starter', 'Online ordering platform', 'Warehouse management', 'Advanced analytics', 'Priority support'],
                'Choose Professional',
            ],
            [
                'enterprise-plan', 'website', 'Enterprise Plan', 'Advanced solutions for larger businesses.',
                999, '$999+', '/ month', '', '', false,
                ['Everything in Professional', 'Unlimited branch management', 'Custom software integrations', 'Advanced business intelligence', 'Premium 24/7 support'],
                'Contact Sales',
            ],
            [
                'basic-hourly', 'hourly', 'Basic Hourly Plan', 'Perfect for small tasks and basic technical assistance.',
                15, '', '/ hour', '', '', false,
                ['Basic website updates', 'Bug fixes', 'Minor UI improvements', 'Basic technical support', 'Email assistance'],
                'Book Now',
            ],
            [
                'professional-hourly', 'hourly', 'Professional Hourly Plan', 'Ideal for growing businesses requiring professional development.',
                30, '', '/ hour', '', 'Popular', true,
                ['Full-stack development', 'Website customization', 'API integrations', 'Database management', 'Performance optimization', 'Priority support'],
                'Book Professional',
            ],
            [
                'expert-hourly', 'hourly', 'Expert Hourly Plan', 'Advanced technical solutions for complex business requirements.',
                50, '', '/ hour', '', '', false,
                ['Custom software development', 'Advanced system integrations', 'Architecture planning', 'Security optimization', 'Dedicated developer', 'Priority project handling'],
                'Hire an Expert',
            ],
        ];

        foreach ($plans as $index => [$key, $serviceType, $name, $description, $price, $priceLabel, $interval, $alternatePrice, $badge, $featured, $featureTexts, $ctaLabel]) {
            $features = [];
            foreach ($featureTexts as $sortOrder => $text) {
                $features[] = [
                    'text' => $text,
                    'is_enabled' => true,
                    'sort_order' => $sortOrder,
                ];
            }

            $this->addSql(
                'INSERT INTO pricing_plans (plan_key, service_type, name, description, price, price_label, price_interval, alternate_price, badge, features_heading, features, cta_label, cta_href, featured, sort_order, is_published, created_at, updated_at)
                 SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?
                 WHERE NOT EXISTS (SELECT 1 FROM pricing_plans WHERE plan_key = ?)',
                [
                    $key,
                    $serviceType,
                    $name,
                    $description,
                    $price,
                    $priceLabel,
                    $interval,
                    $alternatePrice,
                    $badge,
                    'Plan includes:',
                    json_encode($features, JSON_THROW_ON_ERROR),
                    $ctaLabel,
                    '/contact',
                    $featured ? 1 : 0,
                    ($index + 1) * 10,
                    $now,
                    $now,
                    $key,
                ],
            );
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException(
            'Default plans may have been edited by administrators; rolling this migration back would risk data loss.',
        );
    }
}
