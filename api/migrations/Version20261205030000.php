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

        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');

        foreach ($updates as $planKey => $update) {
            $expectedFeatures = [];
            foreach ($update['features'] as $index => $text) {
                $expectedFeatures[] = [
                    'text' => $text,
                    'is_enabled' => true,
                    'sort_order' => $index,
                ];
            }

            $expectedJson = json_encode($expectedFeatures, JSON_THROW_ON_ERROR);

            $this->addSql(
                "UPDATE pricing_plans SET description = ?, features = ?, updated_at = ?
                 WHERE plan_key = ? AND service_type = 'website'
                 AND (description <> ? OR features <> ?)",
                [
                    $update['description'],
                    $expectedJson,
                    $now,
                    $planKey,
                    $update['description'],
                    $expectedJson,
                ],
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
