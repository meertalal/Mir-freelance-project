<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261129100000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store country calling codes for country markets.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("ALTER TABLE country_markets ADD country_code VARCHAR(8) NOT NULL DEFAULT ''");

        $this->addSql(<<<'SQL'
UPDATE country_markets
SET country_code = CASE LOWER(name)
    WHEN 'usa' THEN '+1'
    WHEN 'united states' THEN '+1'
    WHEN 'canada' THEN '+1'
    WHEN 'mexico' THEN '+52'
    WHEN 'guatemala' THEN '+502'
    WHEN 'belize' THEN '+501'
    WHEN 'honduras' THEN '+504'
    WHEN 'el salvador' THEN '+503'
    WHEN 'nicaragua' THEN '+505'
    WHEN 'costa rica' THEN '+506'
    WHEN 'panama' THEN '+507'
    WHEN 'cuba' THEN '+53'
    WHEN 'jamaica' THEN '+1'
    WHEN 'haiti' THEN '+509'
    WHEN 'bahamas' THEN '+1'
    WHEN 'brazil' THEN '+55'
    WHEN 'argentina' THEN '+54'
    WHEN 'chile' THEN '+56'
    WHEN 'colombia' THEN '+57'
    WHEN 'france' THEN '+33'
    WHEN 'germany' THEN '+49'
    WHEN 'netherlands' THEN '+31'
    WHEN 'united kingdom' THEN '+44'
    WHEN 'uk' THEN '+44'
    WHEN 'switzerland' THEN '+41'
    WHEN 'poland' THEN '+48'
    WHEN 'ukraine' THEN '+380'
    WHEN 'romania' THEN '+40'
    WHEN 'norway' THEN '+47'
    WHEN 'sweden' THEN '+46'
    WHEN 'finland' THEN '+358'
    WHEN 'italy' THEN '+39'
    WHEN 'spain' THEN '+34'
    WHEN 'greece' THEN '+30'
    WHEN 'egypt' THEN '+20'
    WHEN 'libya' THEN '+218'
    WHEN 'morocco' THEN '+212'
    WHEN 'algeria' THEN '+213'
    WHEN 'nigeria' THEN '+234'
    WHEN 'ghana' THEN '+233'
    WHEN 'senegal' THEN '+221'
    WHEN 'kenya' THEN '+254'
    WHEN 'tanzania' THEN '+255'
    WHEN 'ethiopia' THEN '+251'
    WHEN 'cameroon' THEN '+237'
    WHEN 'chad' THEN '+235'
    WHEN 'gabon' THEN '+241'
    WHEN 'south africa' THEN '+27'
    WHEN 'namibia' THEN '+264'
    WHEN 'botswana' THEN '+267'
    WHEN 'saudi arabia' THEN '+966'
    WHEN 'uae' THEN '+971'
    WHEN 'united arab emirates' THEN '+971'
    WHEN 'iraq' THEN '+964'
    WHEN 'iran' THEN '+98'
    WHEN 'oman' THEN '+968'
    WHEN 'bahrain' THEN '+973'
    WHEN 'turkey' THEN '+90'
    WHEN 'kazakhstan' THEN '+7'
    WHEN 'uzbekistan' THEN '+998'
    WHEN 'kyrgyzstan' THEN '+996'
    WHEN 'pakistan' THEN '+92'
    WHEN 'india' THEN '+91'
    WHEN 'bangladesh' THEN '+880'
    WHEN 'nepal' THEN '+977'
    WHEN 'china' THEN '+86'
    WHEN 'japan' THEN '+81'
    WHEN 'south korea' THEN '+82'
    WHEN 'indonesia' THEN '+62'
    WHEN 'malaysia' THEN '+60'
    WHEN 'thailand' THEN '+66'
    WHEN 'vietnam' THEN '+84'
    WHEN 'australia' THEN '+61'
    WHEN 'new zealand' THEN '+64'
    WHEN 'fiji' THEN '+679'
    ELSE country_code
END
WHERE country_code = '';
SQL);
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE country_markets DROP country_code');
    }
}
