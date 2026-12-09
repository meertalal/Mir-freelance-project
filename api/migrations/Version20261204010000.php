<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261204010000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create the editable pricing plans table.';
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

    public function down(Schema $schema): void
    {
        $schema->dropTable('pricing_plans');
    }
}
