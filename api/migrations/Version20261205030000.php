<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261205030000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Shorten website pricing card descriptions and features.';
    }

    public function up(Schema $schema): void
    {
        $updates = [
            'starter-plan' => [
                'description' => 'Essential tools for small businesses.',
                'features' => ['POS system', 'Inventory management', 'Sales analytics', 'Customer management', 'Standard support'],
            ],
            'professional-plan' => [
                'description' => 'For growing businesses ready to scale.',
                'features' => ['Everything in Starter', 'Online ordering platform', 'Warehouse management', 'Advanced analytics', 'Priority support'],
            ],
            'enterprise-plan' => [
                'description' => 'Advanced solutions for larger businesses.',
                'features' => ['Everything in Professional', 'Unlimited branch management', 'Custom software integrations', 'Advanced business intelligence', 'Premium 24/7 support'],
            ],
        ];

        foreach ($updates as $planKey => $update) {
            $features = [];
            foreach ($update['features'] as $index => $text) {
                $features[] = [
                    'text' => $text,
                    'is_enabled' => true,
                    'sort_order' => $index,
                ];
            }

            $this->connection->update(
                'pricing_plans',
                [
                    'description' => $update['description'],
                    'features' => json_encode($features, JSON_THROW_ON_ERROR),
                    'updated_at' => (new \DateTimeImmutable())->format('Y-m-d H:i:s'),
                ],
                ['plan_key' => $planKey, 'service_type' => 'website'],
            );
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException(
            'This migration replaces concise website pricing copy; administrator-authored changes are not reverted.',
        );
    }
}
