<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\PricingPlan;
use App\Repository\PricingPlanRepository;
use App\Support\ApiException;
use App\Support\ReadsInput;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;

final class PricingPlanService
{
    use ReadsInput;

    public function __construct(
        private readonly PricingPlanRepository $plans,
        private readonly EntityManagerInterface $em,
    ) {}

    /** @return list<array<string, mixed>> */
    public function publicList(): array
    {
        return array_map(static fn (PricingPlan $plan): array => $plan->toArray(true), $this->plans->all(true));
    }

    /** @return list<array<string, mixed>> */
    public function adminList(): array
    {
        return array_map(static fn (PricingPlan $plan): array => $plan->toArray(), $this->plans->all(false));
    }

    public function get(int $id): PricingPlan
    {
        $plan = $this->plans->find($id);
        if ($plan === null) {
            throw new ApiException('Pricing plan not found.', 404);
        }

        return $plan;
    }

    /** @param array<string, mixed> $input */
    public function create(array $input): PricingPlan
    {
        $plan = new PricingPlan();
        $plan->setSortOrder($this->plans->nextSortOrder());
        $this->hydrate($plan, $input);
        $this->plans->save($plan);

        return $plan;
    }

    /** @param array<string, mixed> $input */
    public function update(int $id, array $input): PricingPlan
    {
        $plan = $this->get($id);
        $this->hydrate($plan, $input);
        $plan->touch();
        $this->plans->save($plan);

        return $plan;
    }

    public function delete(int $id): void
    {
        $this->plans->remove($this->get($id));
    }

    /**
     * @param list<int> $ids
     * @return list<array<string, mixed>>
     */
    public function bulkSetPublished(array $ids, bool $published): array
    {
        $ids = array_values(array_unique($ids));
        if ($ids === [] || count($ids) > 100 || min($ids) < 1) {
            throw new ValidationException(['ids' => 'Select between 1 and 100 valid pricing plans.']);
        }

        return $this->em->wrapInTransaction(function () use ($ids, $published): array {
            $plans = $this->plans->findByIds($ids);
            if (count($plans) !== count($ids)) {
                throw new ApiException('One or more pricing plans were not found.', 404);
            }

            foreach ($plans as $plan) {
                $plan->setPublished($published);
                $plan->touch();
            }

            return array_map(static fn (PricingPlan $plan): array => $plan->toArray(), $plans);
        });
    }

    /** @param array<string, mixed> $input */
    private function hydrate(PricingPlan $plan, array $input): void
    {
        $errors = [];
        $name = $this->text($input['name'] ?? $plan->getName());
        if (mb_strlen($name) < 2 || mb_strlen($name) > 120) {
            $errors['name'] = 'Name must be 2 to 120 characters.';
        }

        $keySource = $this->text($input['plan_key'] ?? $plan->getPlanKey());
        $key = $this->slugify($keySource !== '' ? $keySource : $name);
        if ($key === '') {
            $errors['plan_key'] = 'A plan key is required.';
        } elseif ($plan->getPlanKey() !== $key && $this->plans->findByPlanKey($key) !== null) {
            $errors['plan_key'] = 'Another pricing plan already uses this key.';
        }

        $serviceType = $this->text($input['service_type'] ?? $plan->getServiceType());
        if (!in_array($serviceType, ['website', 'hourly'], true)) {
            $errors['service_type'] = 'Service type must be website or hourly.';
        }

        $description = $this->text($input['description'] ?? $plan->getDescription());
        if (mb_strlen($description) < 5 || mb_strlen($description) > 500) {
            $errors['description'] = 'Description must be 5 to 500 characters.';
        }

        $details = $this->text($input['details'] ?? $plan->getDetails());
        if (mb_strlen($details) > 5000) {
            $errors['details'] = 'Detailed description must be no longer than 5000 characters.';
        }

        $priceInput = $input['price'] ?? $plan->getPrice();
        $price = is_numeric($priceInput) ? (float) $priceInput : -1;
        if ($price < 0 || $price > 100000000 || abs($price * 100 - round($price * 100)) > 0.00001) {
            $errors['price'] = 'Price must be between 0 and 100000000, with up to 2 decimal places.';
        }

        $currency = strtoupper($this->text($input['currency'] ?? $plan->getCurrency()));
        if (!preg_match('/^[A-Z]{3}$/', $currency)) {
            $errors['currency'] = 'Currency must be a 3-letter currency code.';
        }

        $originalPriceInput = array_key_exists('original_price', $input)
            ? $input['original_price']
            : $plan->getOriginalPrice();
        $originalPrice = ($originalPriceInput === null || $originalPriceInput === '')
            ? null
            : (is_numeric($originalPriceInput) ? (float) $originalPriceInput : -1);
        if ($originalPrice !== null && ($originalPrice < 0 || $originalPrice > 100000000 || abs($originalPrice * 100 - round($originalPrice * 100)) > 0.00001)) {
            $errors['original_price'] = 'Original price must be empty or a valid amount with up to 2 decimal places.';
        }

        $icon = $this->text($input['icon'] ?? $plan->getIcon());
        if (!preg_match('/^[a-z0-9-]{1,40}$/', $icon)) {
            $errors['icon'] = 'Icon key can only contain lowercase letters, numbers and dashes.';
        }

        $priceLabel = $this->text($input['price_label'] ?? $plan->getPriceLabel());
        $priceInterval = $this->text($input['price_interval'] ?? $plan->getPriceInterval());
        $alternatePrice = $this->text($input['alternate_price'] ?? $plan->getAlternatePrice());
        $badge = $this->text($input['badge'] ?? $plan->getBadge());
        $featuresHeading = $this->text($input['features_heading'] ?? $plan->getFeaturesHeading());
        $ctaLabel = $this->text($input['cta_label'] ?? $plan->getCtaLabel());
        $ctaHref = $this->text($input['cta_href'] ?? $plan->getCtaHref());

        foreach ([
            'price_label' => [$priceLabel, 40],
            'price_interval' => [$priceInterval, 40],
            'alternate_price' => [$alternatePrice, 120],
            'badge' => [$badge, 40],
            'features_heading' => [$featuresHeading, 100],
            'cta_label' => [$ctaLabel, 80],
            'cta_href' => [$ctaHref, 255],
        ] as $field => [$value, $maxLength]) {
            if (mb_strlen($value) > $maxLength) {
                $errors[$field] = ucfirst(str_replace('_', ' ', $field)) . ' is too long.';
            }
        }

        if ($priceInterval === '') {
            $errors['price_interval'] = 'Price interval is required.';
        }
        if ($featuresHeading === '') {
            $errors['features_heading'] = 'Features heading is required.';
        }
        if ($ctaLabel === '') {
            $errors['cta_label'] = 'Button label is required.';
        }
        if (!str_starts_with($ctaHref, '/') || str_starts_with($ctaHref, '//')) {
            $errors['cta_href'] = 'Button link must be a local path beginning with /.';
        }

        $featuresInput = $input['features'] ?? $plan->getFeatures();
        $features = [];
        if (!is_array($featuresInput)) {
            $errors['features'] = 'Features must be provided as a list.';
        } else {
            foreach (array_values($featuresInput) as $index => $feature) {
                if (is_scalar($feature)) {
                    $text = trim((string) $feature);
                    $enabled = true;
                    $featureOrder = $index;
                } elseif (is_array($feature) && is_scalar($feature['text'] ?? null)) {
                    $text = trim((string) $feature['text']);
                    $enabled = $this->bool($feature['is_enabled'] ?? true);
                    $featureOrder = $this->intOrNull($feature['sort_order'] ?? null) ?? $index;
                } else {
                    $errors['features'] = 'Each feature must be text.';
                    break;
                }

                if ($text !== '') {
                    if (mb_strlen($text) > 180 || $featureOrder < 0 || $featureOrder > 100000) {
                        $errors['features'] = 'Feature text or order is invalid.';
                        continue;
                    }
                    $features[] = [
                        'text' => $text,
                        'is_enabled' => $enabled,
                        'sort_order' => $featureOrder,
                    ];
                }
            }
            if (count($features) > 30) {
                $errors['features'] = 'Enter no more than 30 features.';
            }
        }

        $minBillableHours = $this->optionalInt(
            array_key_exists('min_billable_hours', $input) ? $input['min_billable_hours'] : $plan->getMinBillableHours(),
        );
        if ($minBillableHours === false || ($minBillableHours !== null && ($minBillableHours < 1 || $minBillableHours > 10000))) {
            $errors['min_billable_hours'] = 'Minimum billable hours must be empty or between 1 and 10000.';
            $minBillableHours = null;
        }
        $estimatedHours = $this->optionalInt(
            array_key_exists('estimated_hours', $input) ? $input['estimated_hours'] : $plan->getEstimatedHours(),
        );
        if ($estimatedHours === false || ($estimatedHours !== null && ($estimatedHours < 1 || $estimatedHours > 10000))) {
            $errors['estimated_hours'] = 'Estimated hours must be empty or between 1 and 10000.';
            $estimatedHours = null;
        }

        $sortOrder = $this->intOrNull($input['sort_order'] ?? null) ?? $plan->getSortOrder();
        if ($sortOrder < 0 || $sortOrder > 100000) {
            $errors['sort_order'] = 'Sort order must be between 0 and 100000.';
        }

        if ($errors !== []) {
            throw new ValidationException($errors);
        }

        $plan->setPlanKey($key);
        $plan->setServiceType($serviceType);
        $plan->setName($name);
        $plan->setDescription($description);
        $plan->setDetails($details);
        $plan->setPrice($price);
        $plan->setCurrency($currency);
        $plan->setOriginalPrice($originalPrice);
        $plan->setPriceLabel($priceLabel);
        $plan->setPriceInterval($priceInterval);
        $plan->setAlternatePrice($alternatePrice);
        $plan->setBadge($badge);
        $plan->setIcon($icon);
        $plan->setFeaturesHeading($featuresHeading);
        $plan->setFeatures($features);
        $plan->setMinBillableHours($minBillableHours);
        $plan->setEstimatedHours($estimatedHours);
        $plan->setCtaLabel($ctaLabel);
        $plan->setCtaHref($ctaHref);
        $plan->setFeatured($this->bool($input['featured'] ?? $plan->isFeatured()));
        $plan->setSortOrder($sortOrder);
        $plan->setPublished($this->bool($input['is_published'] ?? $plan->isPublished()));
        $plan->setActive($this->bool($input['is_active'] ?? $plan->isActive()));
    }

}
