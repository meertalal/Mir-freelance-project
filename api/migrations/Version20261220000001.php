<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261220000001 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add show_on_home, home_short_text and home_order to services and copy home_services data into it.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE services ADD show_on_home TINYINT(1) NOT NULL DEFAULT 0 AFTER is_published');
        $this->addSql('ALTER TABLE services ADD home_short_text VARCHAR(500) NULL DEFAULT NULL AFTER description');
        $this->addSql('ALTER TABLE services ADD home_order INT NULL DEFAULT NULL AFTER home_short_text');
        $this->addSql('CREATE INDEX idx_services_home_show ON services (show_on_home, is_published)');
        $this->addSql('CREATE INDEX idx_services_home_order ON services (home_order)');
    }

    public function postUp(Schema $schema): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');

        $homeServices = $this->connection->fetchAllAssociative('SELECT * FROM home_services');

        foreach ($homeServices as $homeService) {
            $service = $this->connection->fetchAssociative(
                'SELECT id FROM services WHERE title = ? LIMIT 1',
                [(string) $homeService['title']]
            );

            if ($service !== false && $service !== null) {
                $this->connection->update(
                    'services',
                    [
                        'show_on_home' => true,
                        'home_short_text' => null,
                        'home_order' => (int) $homeService['sort_order'],
                        'updated_at' => $now,
                    ],
                    ['id' => (int) $service['id']]
                );
            }
        }
    }

    public function down(Schema $schema): void
    {
        // Intentionally irreversible: administrator-edited service data must not be lost.
        $this->throwIrreversibleMigrationException(
            'This migration modifies administrator-edited service records and cannot be safely rolled back.',
        );
    }

}
