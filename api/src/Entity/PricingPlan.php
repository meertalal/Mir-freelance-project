<?php

declare(strict_types=1);

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'pricing_plans')]
#[ORM\Index(name: 'idx_pricing_plans_order', columns: ['sort_order'])]
#[ORM\Index(name: 'idx_pricing_plans_type', columns: ['service_type'])]
class PricingPlan
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: 'integer')]
    private ?int $id = null;

    #[ORM\Column(name: 'plan_key', type: 'string', length: 120, unique: true)]
    private string $planKey = '';

    #[ORM\Column(name: 'service_type', type: 'string', length: 20)]
    private string $serviceType = 'website';

    #[ORM\Column(type: 'string', length: 120)]
    private string $name = '';

    #[ORM\Column(type: 'string', length: 500)]
    private string $description = '';

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $details = null;

    #[ORM\Column(type: 'decimal', precision: 10, scale: 2)]
    private string $price = '0.00';

    #[ORM\Column(type: 'string', length: 3, options: ['default' => 'USD'])]
    private string $currency = 'USD';

    #[ORM\Column(name: 'original_price', type: 'decimal', precision: 10, scale: 2, nullable: true)]
    private ?string $originalPrice = null;

    #[ORM\Column(name: 'price_label', type: 'string', length: 40, options: ['default' => ''])]
    private string $priceLabel = '';

    #[ORM\Column(name: 'price_interval', type: 'string', length: 40)]
    private string $priceInterval = '';

    #[ORM\Column(name: 'alternate_price', type: 'string', length: 120, options: ['default' => ''])]
    private string $alternatePrice = '';

    #[ORM\Column(type: 'string', length: 40, options: ['default' => ''])]
    private string $badge = '';

    #[ORM\Column(type: 'string', length: 40, options: ['default' => 'zap'])]
    private string $icon = 'zap';

    #[ORM\Column(name: 'features_heading', type: 'string', length: 100)]
    private string $featuresHeading = 'Plan includes:';

    /** @var list<array{text: string, is_enabled: bool, sort_order: int}> */
    #[ORM\Column(type: 'json')]
    private array $features = [];

    #[ORM\Column(name: 'min_billable_hours', type: 'integer', nullable: true)]
    private ?int $minBillableHours = null;

    #[ORM\Column(name: 'estimated_hours', type: 'integer', nullable: true)]
    private ?int $estimatedHours = null;

    #[ORM\Column(name: 'cta_label', type: 'string', length: 80)]
    private string $ctaLabel = '';

    #[ORM\Column(name: 'cta_href', type: 'string', length: 255)]
    private string $ctaHref = '/contact';

    #[ORM\Column(type: 'boolean', options: ['default' => false])]
    private bool $featured = false;

    #[ORM\Column(name: 'sort_order', type: 'integer', options: ['default' => 0])]
    private int $sortOrder = 0;

    #[ORM\Column(name: 'is_published', type: 'boolean', options: ['default' => true])]
    private bool $isPublished = true;

    #[ORM\Column(name: 'is_active', type: 'boolean', options: ['default' => true])]
    private bool $isActive = true;

    #[ORM\Column(name: 'created_at', type: 'datetime_immutable')]
    private \DateTimeImmutable $createdAt;

    #[ORM\Column(name: 'updated_at', type: 'datetime_immutable')]
    private \DateTimeImmutable $updatedAt;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }
    public function getPlanKey(): string { return $this->planKey; }
    public function getServiceType(): string { return $this->serviceType; }
    public function getName(): string { return $this->name; }
    public function getDescription(): string { return $this->description; }
    public function getDetails(): string { return $this->details ?? ''; }
    public function getPrice(): float { return (float) $this->price; }
    public function getCurrency(): string { return $this->currency; }
    public function getOriginalPrice(): ?float { return $this->originalPrice === null ? null : (float) $this->originalPrice; }
    public function getPriceLabel(): string { return $this->priceLabel; }
    public function getPriceInterval(): string { return $this->priceInterval; }
    public function getAlternatePrice(): string { return $this->alternatePrice; }
    public function getBadge(): string { return $this->badge; }
    public function getIcon(): string { return $this->icon; }
    public function getFeaturesHeading(): string { return $this->featuresHeading; }
    /** @return list<array{text: string, is_enabled: bool, sort_order: int}> */
    public function getFeatures(): array { return $this->features; }
    public function getMinBillableHours(): ?int { return $this->minBillableHours; }
    public function getEstimatedHours(): ?int { return $this->estimatedHours; }
    public function getCtaLabel(): string { return $this->ctaLabel; }
    public function getCtaHref(): string { return $this->ctaHref; }
    public function isFeatured(): bool { return $this->featured; }
    public function isActive(): bool { return $this->isActive; }
    public function getSortOrder(): int { return $this->sortOrder; }
    public function isPublished(): bool { return $this->isPublished; }

    public function setPlanKey(string $value): void { $this->planKey = $value; }
    public function setServiceType(string $value): void { $this->serviceType = $value; }
    public function setName(string $value): void { $this->name = $value; }
    public function setDescription(string $value): void { $this->description = $value; }
    public function setDetails(?string $value): void { $this->details = $value; }
    public function setPrice(float|int $value): void { $this->price = number_format((float) $value, 2, '.', ''); }
    public function setCurrency(string $value): void { $this->currency = $value; }
    public function setOriginalPrice(float|int|null $value): void { $this->originalPrice = $value === null ? null : number_format((float) $value, 2, '.', ''); }
    public function setPriceLabel(string $value): void { $this->priceLabel = $value; }
    public function setPriceInterval(string $value): void { $this->priceInterval = $value; }
    public function setAlternatePrice(string $value): void { $this->alternatePrice = $value; }
    public function setBadge(string $value): void { $this->badge = $value; }
    public function setIcon(string $value): void { $this->icon = $value; }
    public function setFeaturesHeading(string $value): void { $this->featuresHeading = $value; }
    /** @param list<array{text: string, is_enabled: bool, sort_order: int}> $value */
    public function setFeatures(array $value): void { $this->features = $value; }
    public function setMinBillableHours(?int $value): void { $this->minBillableHours = $value; }
    public function setEstimatedHours(?int $value): void { $this->estimatedHours = $value; }
    public function setCtaLabel(string $value): void { $this->ctaLabel = $value; }
    public function setCtaHref(string $value): void { $this->ctaHref = $value; }
    public function setFeatured(bool $value): void { $this->featured = $value; }
    public function setActive(bool $value): void { $this->isActive = $value; }
    public function setSortOrder(int $value): void { $this->sortOrder = $value; }
    public function setPublished(bool $value): void { $this->isPublished = $value; }

    public function touch(): void
    {
        $this->updatedAt = new \DateTimeImmutable();
    }

    /** @return array<string, mixed> */
    public function toArray(bool $public = false): array
    {
        $features = $this->features;
        if ($public) {
            $features = array_values(array_map(
                static fn (array $feature): string => $feature['text'],
                array_filter($features, static fn (array $feature): bool => $feature['is_enabled']),
            ));
        }

        return [
            'id' => $this->id,
            'plan_key' => $this->planKey,
            'service_type' => $this->serviceType,
            'name' => $this->name,
            'description' => $this->description,
            'details' => $this->getDetails(),
            'price' => $this->getPrice(),
            'currency' => $this->currency,
            'original_price' => $this->getOriginalPrice(),
            'price_label' => $this->priceLabel,
            'price_interval' => $this->priceInterval,
            'alternate_price' => $this->alternatePrice,
            'badge' => $this->badge,
            'icon' => $this->icon,
            'features_heading' => $this->featuresHeading,
            'features' => $features,
            'min_billable_hours' => $this->minBillableHours,
            'estimated_hours' => $this->estimatedHours,
            'cta_label' => $this->ctaLabel,
            'cta_href' => $this->ctaHref,
            'featured' => $this->featured,
            'sort_order' => $this->sortOrder,
            'is_published' => $this->isPublished,
            'is_active' => $this->isActive,
            'updated_at' => $this->updatedAt->format(\DATE_ATOM),
        ];
    }
}
