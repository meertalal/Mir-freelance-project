<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261204010000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create editable pricing plans and seed the existing public plans.';
    }

    public function up(Schema $schema): void
    {
        $plans = $schema->createTable('pricing_plans');
        $plans->addColumn('id', 'integer', ['autoincrement' => true, 'unsigned' => true]);
        $plans->addColumn('plan_key', 'string', ['length' => 120]);
        $plans->addColumn('service_type', 'string', ['length' => 20]);
        $plans->addColumn('name', 'string', ['length' => 120]);
        $plans->addColumn('description', 'string', ['length' => 500]);
        $plans->addColumn('price', 'integer');
        $plans->addColumn('price_label', 'string', ['length' => 40, 'default' => '']);
        $plans->addColumn('price_interval', 'string', ['length' => 40]);
        $plans->addColumn('alternate_price', 'string', ['length' => 120, 'default' => '']);
        $plans->addColumn('badge', 'string', ['length' => 40, 'default' => '']);
        $plans->addColumn('features_heading', 'string', ['length' => 100]);
        $plans->addColumn('features', 'json');
        $plans->addColumn('cta_label', 'string', ['length' => 80]);
        $plans->addColumn('cta_href', 'string', ['length' => 255]);
        $plans->addColumn('featured', 'boolean', ['default' => false]);
        $plans->addColumn('sort_order', 'integer', ['default' => 0]);
        $plans->addColumn('is_published', 'boolean', ['default' => true]);
        $plans->addColumn('created_at', 'datetime_immutable');
        $plans->addColumn('updated_at', 'datetime_immutable');
        $plans->setPrimaryKey(['id']);
        $plans->addUniqueIndex(['plan_key'], 'uniq_pricing_plans_key');
        $plans->addIndex(['sort_order'], 'idx_pricing_plans_order');
        $plans->addIndex(['service_type'], 'idx_pricing_plans_type');

        // Seed pricing plans after table creation
        $this->seedPricingPlans();
    }

    private function seedPricingPlans(): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');

        $planData = [
            [
                'plan_key' => 'starter-plan',
                'service_type' => 'website',
                'name' => 'Starter Plan',
                'description' => 'Essential tools for small businesses.',
                'price' => 199,
                'price_label' => '',
                'price_interval' => '/ month',
                'alternate_price' => '',
                'badge' => '',
                'features_heading' => 'Plan includes:',
                'features' => ['POS system', 'Inventory management', 'Sales analytics', 'Customer management', 'Standard support'],
                'cta_label' => 'Get Started',
                'cta_href' => '/contact',
                'featured' => false,
            ],
            [
                'plan_key' => 'professional-plan',
                'service_type' => 'website',
                'name' => 'Professional Plan',
                'description' => 'For growing businesses ready to scale.',
                'price' => 499,
                'price_label' => '',
                'price_interval' => '/ month',
                'alternate_price' => '',
                'badge' => 'Most Popular',
                'features_heading' => 'Plan includes:',
                'features' => ['Everything in Starter', 'Online ordering platform', 'Warehouse management', 'Advanced analytics', 'Priority support'],
                'cta_label' => 'Choose Professional',
                'cta_href' => '/contact',
                'featured' => true,
            ],
            [
                'plan_key' => 'enterprise-plan',
                'service_type' => 'website',
                'name' => 'Enterprise Plan',
                'description' => 'Advanced solutions for larger businesses.',
                'price' => 999,
                'price_label' => '$999+',
                'price_interval' => '/ month',
                'alternate_price' => '',
                'badge' => '',
                'features_heading' => 'Plan includes:',
                'features' => ['Everything in Professional', 'Unlimited branch management', 'Custom software integrations', 'Advanced business intelligence', 'Premium 24/7 support'],
                'cta_label' => 'Contact Sales',
                'cta_href' => '/contact',
                'featured' => false,
            ],
            [
                'plan_key' => 'basic-hourly',
                'service_type' => 'hourly',
                'name' => 'Basic Hourly Plan',
                'description' => 'Perfect for small tasks and basic technical assistance.',
                'price' => 15,
                'price_label' => '',
                'price_interval' => '/ hour',
                'alternate_price' => '',
                'badge' => '',
                'features_heading' => 'Plan includes:',
                'features' => ['Basic website updates', 'Bug fixes', 'Minor UI improvements', 'Basic technical support', 'Email assistance'],
                'cta_label' => 'Book Now',
                'cta_href' => '/contact',
                'featured' => false,
            ],
            [
                'plan_key' => 'professional-hourly',
                'service_type' => 'hourly',
                'name' => 'Professional Hourly Plan',
                'description' => 'Ideal for growing businesses requiring professional development.',
                'price' => 30,
                'price_label' => '',
                'price_interval' => '/ hour',
                'alternate_price' => '',
                'badge' => 'Popular',
                'features_heading' => 'Plan includes:',
                'features' => ['Full-stack development', 'Website customization', 'API integrations', 'Database management', 'Performance optimization', 'Priority support'],
                'cta_label' => 'Book Professional',
                'cta_href' => '/contact',
                'featured' => true,
            ],
            [
                'plan_key' => 'expert-hourly',
                'service_type' => 'hourly',
                'name' => 'Expert Hourly Plan',
                'description' => 'Advanced technical solutions for complex business requirements.',
                'price' => 50,
                'price_label' => '',
                'price_interval' => '/ hour',
                'alternate_price' => '',
                'badge' => '',
                'features_heading' => 'Plan includes:',
                'features' => ['Custom software development', 'Advanced system integrations', 'Architecture planning', 'Security optimization', 'Dedicated developer', 'Priority project handling'],
                'cta_label' => 'Hire an Expert',
                'cta_href' => '/contact',
                'featured' => false,
            ],
        ];

        foreach ($planData as $index => $plan) {
            $features = array_map(
                fn(string $text, int $sortOrder) => [
                    'text' => $text,
                    'is_enabled' => true,
                    'sort_order' => $sortOrder,
                ],
                $plan['features'],
                array_keys($plan['features']),
            );

            $this->addSql(
                'INSERT INTO pricing_plans (plan_key, service_type, name, description, price, price_label, price_interval, alternate_price, badge, features_heading, features, cta_label, cta_href, featured, sort_order, is_published, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)',
                [
                    $plan['plan_key'],
                    $plan['service_type'],
                    $plan['name'],
                    $plan['description'],
                    $plan['price'],
                    $plan['price_label'],
                    $plan['price_interval'],
                    $plan['alternate_price'],
                    $plan['badge'],
                    $plan['features_heading'],
                    json_encode($features, JSON_THROW_ON_ERROR),
                    $plan['cta_label'],
                    $plan['cta_href'],
                    $plan['featured'] ? 1 : 0,
                    ($index + 1) * 10,
                    $now,
                    $now,
                ],
            );
        }
    }

    public function down(Schema $schema): void
    {
        $schema->dropTable('pricing_plans');
    }
}
