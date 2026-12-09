<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\PricingSettings;
use App\Support\ApiException;
use App\Support\ReadsInput;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;

final class PricingSettingsService
{
    use ReadsInput;

    public function __construct(private readonly EntityManagerInterface $em) {}

    /** @return array<string, mixed> */
    public function get(): array
    {
        try {
            $settings = $this->em->find(PricingSettings::class, 1);
        } catch (\Throwable) {
            return (new PricingSettings())->toArray();
        }

        if ($settings === null) {
            $settings = new PricingSettings();
            try {
                $this->em->persist($settings);
                $this->em->flush();
            } catch (\Throwable) {
                // Keep serving defaults when the table or row is unavailable.
            }
        }

        return $settings->toArray();
    }

    /** @param array<string, mixed> $input
     *  @return array<string, mixed>
     */
    public function update(array $input): array
    {
        $settings = $this->em->find(PricingSettings::class, 1);
        if ($settings === null) {
            throw new ApiException('Pricing settings are not configured.', 500);
        }

        $errors = [];
        $currency = strtoupper($this->text($input['default_currency'] ?? 'USD'));
        if (!preg_match('/^[A-Z]{3}$/', $currency)) {
            $errors['default_currency'] = 'Currency must be a 3-letter currency code.';
        }

        $currencyFormat = $this->text($input['currency_format'] ?? 'symbol');
        if (!in_array($currencyFormat, ['symbol', 'code'], true)) {
            $errors['currency_format'] = 'Currency format must be symbol or code.';
        }

        $websiteHeading = $this->text($input['website_heading'] ?? '');
        $websiteDescription = $this->text($input['website_description'] ?? '');
        $hourlyHeading = $this->text($input['hourly_heading'] ?? '');
        $hourlyDescription = $this->text($input['hourly_description'] ?? '');
        $defaultCtaLabel = $this->text($input['default_cta_label'] ?? '');
        $defaultCtaHref = $this->text($input['default_cta_href'] ?? '');
        $disclaimer = $this->text($input['disclaimer'] ?? '');

        foreach ([
            'website_heading' => [$websiteHeading, 180],
            'website_description' => [$websiteDescription, 1000],
            'hourly_heading' => [$hourlyHeading, 180],
            'hourly_description' => [$hourlyDescription, 1000],
            'default_cta_label' => [$defaultCtaLabel, 80],
            'default_cta_href' => [$defaultCtaHref, 255],
            'disclaimer' => [$disclaimer, 2000],
        ] as $field => [$value, $maxLength]) {
            if (mb_strlen($value) > $maxLength) {
                $errors[$field] = ucfirst(str_replace('_', ' ', $field)) . ' is too long.';
            }
        }
        if ($websiteHeading === '' || $hourlyHeading === '') {
            $errors['headings'] = 'Website and hourly section headings are required.';
        }
        if ($defaultCtaLabel === '') {
            $errors['default_cta_label'] = 'Default button label is required.';
        }
        if (!str_starts_with($defaultCtaHref, '/') || str_starts_with($defaultCtaHref, '//')) {
            $errors['default_cta_href'] = 'Default button link must be a local path beginning with /.';
        }

        if ($errors !== []) {
            throw new ValidationException($errors);
        }

        $settings->setDefaultCurrency($currency);
        $settings->setCurrencyFormat($currencyFormat);
        $settings->setWebsiteVisible($this->bool($input['website_visible'] ?? true));
        $settings->setHourlyVisible($this->bool($input['hourly_visible'] ?? true));
        $settings->setWebsiteHeading($websiteHeading);
        $settings->setWebsiteDescription($websiteDescription);
        $settings->setHourlyHeading($hourlyHeading);
        $settings->setHourlyDescription($hourlyDescription);
        $settings->setDefaultCtaLabel($defaultCtaLabel);
        $settings->setDefaultCtaHref($defaultCtaHref);
        $settings->setDisclaimer($disclaimer);
        $settings->touch();
        $this->em->flush();

        return $settings->toArray();
    }

}
