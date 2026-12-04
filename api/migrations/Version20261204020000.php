<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261204020000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Expand existing pricing plans and add singleton public pricing settings.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE pricing_plans MODIFY price DECIMAL(10, 2) NOT NULL');
        $this->addSql('ALTER TABLE pricing_plans ADD details TEXT DEFAULT NULL');
        $this->addSql("ALTER TABLE pricing_plans ADD currency CHAR(3) NOT NULL DEFAULT 'USD'");
        $this->addSql('ALTER TABLE pricing_plans ADD original_price DECIMAL(10, 2) DEFAULT NULL');
        $this->addSql("ALTER TABLE pricing_plans ADD icon VARCHAR(40) NOT NULL DEFAULT 'zap'");
        $this->addSql('ALTER TABLE pricing_plans ADD min_billable_hours INT DEFAULT NULL');
        $this->addSql('ALTER TABLE pricing_plans ADD estimated_hours INT DEFAULT NULL');
        $this->addSql('ALTER TABLE pricing_plans ADD is_active TINYINT(1) NOT NULL DEFAULT 1');
        $this->addSql('CREATE INDEX idx_pricing_plans_active ON pricing_plans (is_active)');

        $settings = $schema->createTable('pricing_settings');
        $settings->addColumn('id', 'integer');
        $settings->addColumn('default_currency', 'string', ['length' => 3, 'default' => 'USD']);
        $settings->addColumn('currency_format', 'string', ['length' => 16, 'default' => 'symbol']);
        $settings->addColumn('website_visible', 'boolean', ['default' => true]);
        $settings->addColumn('hourly_visible', 'boolean', ['default' => true]);
        $settings->addColumn('website_heading', 'string', ['length' => 180]);
        $settings->addColumn('website_description', 'text');
        $settings->addColumn('hourly_heading', 'string', ['length' => 180]);
        $settings->addColumn('hourly_description', 'text');
        $settings->addColumn('default_cta_label', 'string', ['length' => 80]);
        $settings->addColumn('default_cta_href', 'string', ['length' => 255, 'default' => '/contact']);
        $settings->addColumn('disclaimer', 'text', ['notnull' => false]);
        $settings->addColumn('updated_at', 'datetime_immutable');
        $settings->setPrimaryKey(['id']);
    }

    public function postUp(Schema $schema): void
    {
        foreach ($this->connection->fetchAllAssociative('SELECT id, features FROM pricing_plans') as $row) {
            $storedFeatures = json_decode((string) $row['features'], true, 512, JSON_THROW_ON_ERROR);
            $features = [];
            foreach (is_array($storedFeatures) ? array_values($storedFeatures) : [] as $index => $feature) {
                if (is_array($feature) && isset($feature['text'])) {
                    $features[] = [
                        'text' => (string) $feature['text'],
                        'is_enabled' => (bool) ($feature['is_enabled'] ?? true),
                        'sort_order' => (int) ($feature['sort_order'] ?? $index),
                    ];
                } elseif (is_scalar($feature)) {
                    $features[] = [
                        'text' => (string) $feature,
                        'is_enabled' => true,
                        'sort_order' => $index,
                    ];
                }
            }

            $this->connection->update(
                'pricing_plans',
                ['features' => json_encode($features, JSON_THROW_ON_ERROR)],
                ['id' => $row['id']],
            );
        }

        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');
        $this->connection->insert('pricing_settings', [
            'id' => 1,
            'default_currency' => 'USD',
            'currency_format' => 'symbol',
            'website_visible' => 1,
            'hourly_visible' => 1,
            'website_heading' => 'Plans for Every Stage of Your Business',
            'website_description' => 'Choose the business management plan that fits your operation, or switch to hourly development services.',
            'hourly_heading' => 'Plans for Every Stage of Your Business',
            'hourly_description' => 'Choose the business management plan that fits your operation, or switch to hourly development services.',
            'default_cta_label' => 'Get Started',
            'default_cta_href' => '/contact',
            'disclaimer' => '',
            'updated_at' => $now,
        ]);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException(
            'Pricing settings and feature metadata may contain administrator-authored data.',
        );
    }
}
