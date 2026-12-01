<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261129120000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Remove bundled country flag paths so markets use admin-uploaded images.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("UPDATE country_markets SET flag_image = '' WHERE flag_image LIKE '%/image/flags/%'");
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException('Bundled flag paths cannot be restored after clearing them.');
    }
}
