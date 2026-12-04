<?php

declare(strict_types=1);

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'pricing_settings')]
class PricingSettings
{
    #[ORM\Id]
    #[ORM\Column(type: 'integer')]
    private int $id = 1;

    #[ORM\Column(name: 'default_currency', type: 'string', length: 3)]
    private string $defaultCurrency = 'USD';

    #[ORM\Column(name: 'currency_format', type: 'string', length: 16)]
    private string $currencyFormat = 'symbol';

    #[ORM\Column(name: 'website_visible', type: 'boolean', options: ['default' => true])]
    private bool $websiteVisible = true;

    #[ORM\Column(name: 'hourly_visible', type: 'boolean', options: ['default' => true])]
    private bool $hourlyVisible = true;

    #[ORM\Column(name: 'website_heading', type: 'string', length: 180)]
    private string $websiteHeading = '';

    #[ORM\Column(name: 'website_description', type: 'text')]
    private string $websiteDescription = '';

    #[ORM\Column(name: 'hourly_heading', type: 'string', length: 180)]
    private string $hourlyHeading = '';

    #[ORM\Column(name: 'hourly_description', type: 'text')]
    private string $hourlyDescription = '';

    #[ORM\Column(name: 'default_cta_label', type: 'string', length: 80)]
    private string $defaultCtaLabel = '';

    #[ORM\Column(name: 'default_cta_href', type: 'string', length: 255)]
    private string $defaultCtaHref = '/contact';

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $disclaimer = null;

    #[ORM\Column(name: 'updated_at', type: 'datetime_immutable')]
    private \DateTimeImmutable $updatedAt;

    public function __construct()
    {
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function setDefaultCurrency(string $value): void { $this->defaultCurrency = $value; }
    public function setCurrencyFormat(string $value): void { $this->currencyFormat = $value; }
    public function setWebsiteVisible(bool $value): void { $this->websiteVisible = $value; }
    public function setHourlyVisible(bool $value): void { $this->hourlyVisible = $value; }
    public function setWebsiteHeading(string $value): void { $this->websiteHeading = $value; }
    public function setWebsiteDescription(string $value): void { $this->websiteDescription = $value; }
    public function setHourlyHeading(string $value): void { $this->hourlyHeading = $value; }
    public function setHourlyDescription(string $value): void { $this->hourlyDescription = $value; }
    public function setDefaultCtaLabel(string $value): void { $this->defaultCtaLabel = $value; }
    public function setDefaultCtaHref(string $value): void { $this->defaultCtaHref = $value; }
    public function setDisclaimer(?string $value): void { $this->disclaimer = $value; }

    public function touch(): void
    {
        $this->updatedAt = new \DateTimeImmutable();
    }

    /** @return array<string, mixed> */
    public function toArray(): array
    {
        return [
            'default_currency' => $this->defaultCurrency,
            'currency_format' => $this->currencyFormat,
            'website_visible' => $this->websiteVisible,
            'hourly_visible' => $this->hourlyVisible,
            'website_heading' => $this->websiteHeading,
            'website_description' => $this->websiteDescription,
            'hourly_heading' => $this->hourlyHeading,
            'hourly_description' => $this->hourlyDescription,
            'default_cta_label' => $this->defaultCtaLabel,
            'default_cta_href' => $this->defaultCtaHref,
            'disclaimer' => $this->disclaimer ?? '',
            'updated_at' => $this->updatedAt->format(\DATE_ATOM),
        ];
    }
}
