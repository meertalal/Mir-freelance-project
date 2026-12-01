<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261128120000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add business performance data to country markets.';
    }

    public function up(Schema $schema): void
    {
        $table = $schema->getTable('country_markets');
        $table->addColumn('currency', 'string', ['length' => 3, 'default' => 'USD']);
        $table->addColumn('market_status', 'string', ['length' => 20, 'default' => 'active']);
        $table->addColumn('market_launch_date', 'date', ['notnull' => false]);
        $table->addColumn('revenue', 'decimal', ['precision' => 15, 'scale' => 2, 'default' => '0.00']);
        $table->addColumn('customers', 'integer', ['unsigned' => true, 'default' => 0]);
        $table->addColumn('target_customers', 'integer', ['unsigned' => true, 'default' => 0]);
        $table->addColumn('growth_rate', 'decimal', ['precision' => 5, 'scale' => 2, 'default' => '0.00']);

        $this->addSql(<<<'SQL'
UPDATE country_markets
SET region = CASE
    WHEN LOWER(name) IN ('usa', 'united states', 'canada', 'mexico', 'cuba', 'jamaica', 'haiti', 'bahamas') THEN 'North America'
    WHEN LOWER(name) IN ('guatemala', 'belize', 'honduras', 'el salvador', 'nicaragua', 'costa rica', 'panama') THEN 'Central America'
    WHEN LOWER(name) IN ('brazil', 'argentina', 'chile', 'colombia') THEN 'South America'
    WHEN LOWER(name) IN ('france', 'germany', 'netherlands', 'united kingdom', 'uk', 'switzerland') THEN 'Western Europe'
    WHEN LOWER(name) IN ('poland', 'ukraine', 'romania') THEN 'Eastern Europe'
    WHEN LOWER(name) IN ('norway', 'sweden', 'finland') THEN 'Northern Europe'
    WHEN LOWER(name) IN ('italy', 'spain', 'greece') THEN 'Southern Europe'
    WHEN LOWER(name) IN ('egypt', 'libya', 'morocco', 'algeria', 'nigeria', 'ghana', 'senegal', 'kenya', 'tanzania', 'ethiopia', 'cameroon', 'chad', 'gabon', 'south africa', 'namibia', 'botswana') THEN 'Africa'
    WHEN LOWER(name) IN ('saudi arabia', 'uae', 'iraq', 'iran', 'oman', 'bahrain', 'turkey') THEN 'Middle East'
    WHEN LOWER(name) IN ('kazakhstan', 'uzbekistan', 'kyrgyzstan', 'pakistan', 'india', 'bangladesh', 'nepal', 'china', 'japan', 'south korea', 'indonesia', 'malaysia', 'thailand', 'vietnam') THEN 'Asia'
    WHEN LOWER(name) IN ('australia', 'new zealand', 'fiji') THEN 'Oceania'
    ELSE region
END
WHERE LOWER(name) IN (
    'usa', 'united states', 'canada', 'mexico',
    'guatemala', 'belize', 'honduras', 'el salvador', 'nicaragua', 'costa rica', 'panama',
    'cuba', 'jamaica', 'haiti', 'bahamas', 'brazil', 'argentina', 'chile', 'colombia',
    'france', 'germany', 'netherlands', 'united kingdom', 'uk', 'switzerland',
    'poland', 'ukraine', 'romania', 'norway', 'sweden', 'finland', 'italy', 'spain', 'greece',
    'egypt', 'libya', 'morocco', 'algeria', 'nigeria', 'ghana', 'senegal', 'kenya', 'tanzania',
    'ethiopia', 'cameroon', 'chad', 'gabon', 'south africa', 'namibia', 'botswana',
    'saudi arabia', 'uae', 'iraq', 'iran', 'oman', 'bahrain', 'turkey',
    'kazakhstan', 'uzbekistan', 'kyrgyzstan', 'pakistan', 'india', 'bangladesh', 'nepal',
    'china', 'japan', 'south korea', 'indonesia', 'malaysia', 'thailand', 'vietnam',
    'australia', 'new zealand', 'fiji'
)
SQL);
    }

    public function down(Schema $schema): void
    {
        $table = $schema->getTable('country_markets');
        foreach (['growth_rate', 'target_customers', 'customers', 'revenue', 'market_launch_date', 'market_status', 'currency'] as $column) {
            $table->dropColumn($column);
        }
    }
}
