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
    }

    public function postUp(Schema $schema): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');
        $plans = [
            ['starter-plan', 'website', 'Starter Plan', 'Ideal for small businesses looking for professional business management tools.', 199, '', '/ month', '', '', 'Plan includes:', ['Complete POS system', 'Inventory management', 'Order management', 'Sales analytics', 'Employee management', 'Customer management', 'Standard support'], 'Get Started', '/contact', false],
            ['professional-plan', 'website', 'Professional Plan', 'Designed for established businesses ready to scale operations.', 499, '', '/ month', '', 'Most Popular', 'Plan includes:', ['Everything in Starter', 'Advanced POS system', 'Online ordering platform', 'Warehouse management', 'Kitchen display system', 'Rider management', 'Advanced analytics and reports', 'HR and accounts management', 'Multi-user access', 'Priority support'], 'Choose Professional', '/contact', true],
            ['enterprise-plan', 'website', 'Enterprise Plan', 'Complete enterprise-grade solutions for large organizations and multi-branch businesses.', 999, '$999+', '/ month', '', '', 'Plan includes:', ['Everything in Professional', 'Unlimited branch management', 'Custom software integrations', 'Advanced business intelligence', 'Dedicated account manager', 'Custom automation workflows', 'Enterprise security', '24/7 premium support', 'Custom onboarding and training'], 'Contact Sales', '/contact', false],
            ['basic-hourly', 'hourly', 'Basic Hourly Plan', 'Perfect for small tasks and basic technical assistance.', 15, '', '/ hour', '', '', 'Plan includes:', ['Basic website updates', 'Bug fixes', 'Minor UI improvements', 'Basic technical support', 'Email assistance'], 'Book Now', '/contact', false],
            ['professional-hourly', 'hourly', 'Professional Hourly Plan', 'Ideal for growing businesses requiring professional development.', 30, '', '/ hour', '', 'Popular', 'Plan includes:', ['Full-stack development', 'Website customization', 'API integrations', 'Database management', 'Performance optimization', 'Priority support'], 'Book Professional', '/contact', true],
            ['expert-hourly', 'hourly', 'Expert Hourly Plan', 'Advanced technical solutions for complex business requirements.', 50, '', '/ hour', '', '', 'Plan includes:', ['Custom software development', 'Advanced system integrations', 'Architecture planning', 'Security optimization', 'Dedicated developer', 'Priority project handling'], 'Hire an Expert', '/contact', false],
        ];

        foreach ($plans as $index => $plan) {
            $this->connection->executeStatement(
                'INSERT INTO pricing_plans (plan_key, service_type, name, description, price, price_label, price_interval, alternate_price, badge, features_heading, features, cta_label, cta_href, featured, sort_order, is_published, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)',
                [
                    $plan[0], $plan[1], $plan[2], $plan[3], $plan[4], $plan[5], $plan[6], $plan[7],
                    $plan[8], $plan[9], json_encode($plan[10], JSON_THROW_ON_ERROR), $plan[11], $plan[12],
                    $plan[13] ? 1 : 0, ($index + 1) * 10, $now, $now,
                ],
            );
        }
    }

    public function down(Schema $schema): void
    {
        $schema->dropTable('pricing_plans');
    }
}
