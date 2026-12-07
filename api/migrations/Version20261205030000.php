<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261205030000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Preserve administrator-authored website pricing descriptions and features.';
    }

    public function up(Schema $schema): void
    {
        // The preceding schema migration already seeds these defaults. Any later edits belong to administrators.
    }

    public function down(Schema $schema): void
    {
    }
}
