<?php

declare(strict_types=1);

namespace App\Service;

use App\Support\Json;
use App\Support\SortOrderWriter;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Http\Message\ServerRequestInterface;

final class CountryMarketService
{
    private const COLUMNS = 'id, name, country_code, region, flag_image, sort_order, show_in_hero, show_in_coverage, currency, market_status, market_launch_date, revenue, customers, target_customers, growth_rate';

    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly SortOrderWriter $order,
    ) {
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function publicList(): array
    {
        return $this->em->getConnection()->fetchAllAssociative(
            "SELECT id, name, region, flag_image, sort_order, show_in_hero, show_in_coverage FROM country_markets WHERE market_status = 'active' AND (show_in_hero = 1 OR show_in_coverage = 1) ORDER BY sort_order, id",
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function adminList(): array
    {
        return $this->em->getConnection()->fetchAllAssociative(
            'SELECT ' . self::COLUMNS . ' FROM country_markets ORDER BY sort_order, id',
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function create(ServerRequestInterface $request): array
    {
        $data = $this->input($request);
        $now = date('Y-m-d H:i:s');
        $db = $this->em->getConnection();
        $db->insert('country_markets', $data + ['created_at' => $now, 'updated_at' => $now]);

        return $this->find((int) $db->lastInsertId());
    }

    /**
     * @return array<string, mixed>
     */
    public function update(int $id, ServerRequestInterface $request): array
    {
        $data = $this->input($request);
        $data['updated_at'] = date('Y-m-d H:i:s');
        $this->em->getConnection()->update('country_markets', $data, ['id' => $id]);

        return $this->find($id);
    }

    public function delete(int $id): void
    {
        $this->em->getConnection()->delete('country_markets', ['id' => $id]);
    }

    /**
     * @param list<int|string> $ids
     */
    public function reorder(array $ids): void
    {
        $this->order->apply($this->em->getConnection(), 'country_markets', $ids);
    }

    /**
     * @return array<string, mixed>
     */
    private function find(int $id): array
    {
        $row = $this->em->getConnection()->fetchAssociative(
            'SELECT ' . self::COLUMNS . ' FROM country_markets WHERE id = ?',
            [$id],
        );
        if (!$row) {
            throw new \RuntimeException('Country not found.');
        }

        return $row;
    }

    /**
     * @return array<string, mixed>
     */
    private function input(ServerRequestInterface $request): array
    {
        $body = Json::body($request);
        $name = trim((string) ($body['name'] ?? ''));
        $countryCode = trim((string) ($body['country_code'] ?? ''));
        $region = trim((string) ($body['region'] ?? ''));
        $flag = trim((string) ($body['flag_image'] ?? ''));
        $sortOrder = filter_var($body['sort_order'] ?? 0, FILTER_VALIDATE_INT);
        $currency = strtoupper(trim((string) ($body['currency'] ?? 'USD')));
        $marketStatus = trim((string) ($body['market_status'] ?? 'active'));
        $launchDate = trim((string) ($body['market_launch_date'] ?? ''));
        $revenue = filter_var($body['revenue'] ?? 0, FILTER_VALIDATE_FLOAT);
        $customers = filter_var($body['customers'] ?? 0, FILTER_VALIDATE_INT);
        $targetCustomers = filter_var($body['target_customers'] ?? 0, FILTER_VALIDATE_INT);
        $growthRate = filter_var($body['growth_rate'] ?? 0, FILTER_VALIDATE_FLOAT);
        $errors = [];
        if ($name === '' || mb_strlen($name) > 100) {
            $errors['name'] = 'Country name is required (maximum 100 characters).';
        }
        if (preg_match('/^\+[1-9]\d{0,2}$/', $countryCode) !== 1) {
            $errors['country_code'] = 'Enter a valid international calling code, such as +1 or +44.';
        }
        if ($region === '' || mb_strlen($region) > 80) {
            $errors['region'] = 'Region is required (maximum 80 characters).';
        }
        if ($flag === '' || mb_strlen($flag) > 255) {
            $errors['flag_image'] = 'Flag image path is required (maximum 255 characters).';
        }
        if ($flag !== '' && preg_match('/\.webp(?:[?#].*)?$/i', $flag) !== 1) {
            $errors['flag_image'] = 'Country flag image must be a WebP file.';
        }
        if ($sortOrder === false || $sortOrder < 0 || $sortOrder > 100000) {
            $errors['sort_order'] = 'Sort number must be an integer between 0 and 100000.';
        }
        if (preg_match('/^[A-Z]{3}$/', $currency) !== 1) {
            $errors['currency'] = 'Choose a valid three-letter currency code.';
        }
        if (!in_array($marketStatus, ['active', 'planned', 'paused'], true)) {
            $errors['market_status'] = 'Choose a valid market status.';
        }
        if ($launchDate !== '' && !$this->isValidDate($launchDate)) {
            $errors['market_launch_date'] = 'Enter a valid market launch date.';
        }
        if ($revenue === false || !is_finite((float) $revenue) || $revenue < 0 || $revenue > 9999999999999.99) {
            $errors['revenue'] = 'Revenue must be a non-negative amount.';
        }
        if ($customers === false || $customers < 0 || $customers > 4294967295) {
            $errors['customers'] = 'Customer count must be a non-negative whole number.';
        }
        if ($targetCustomers === false || $targetCustomers < 0 || $targetCustomers > 4294967295) {
            $errors['target_customers'] = 'Target customers must be a non-negative whole number.';
        }
        if ($growthRate === false || !is_finite((float) $growthRate) || $growthRate < -100 || $growthRate > 1000) {
            $errors['growth_rate'] = 'Growth rate must be between -100% and 1000%.';
        }
        if ($errors) {
            throw new ValidationException($errors);
        }

        return [
            'name' => $name,
            'country_code' => $countryCode,
            'region' => $region,
            'flag_image' => $flag,
            'sort_order' => $sortOrder,
            'show_in_hero' => filter_var($body['show_in_hero'] ?? true, FILTER_VALIDATE_BOOL),
            'show_in_coverage' => filter_var($body['show_in_coverage'] ?? true, FILTER_VALIDATE_BOOL),
            'currency' => $currency,
            'market_status' => $marketStatus,
            'market_launch_date' => $launchDate !== '' ? $launchDate : null,
            'revenue' => number_format((float) $revenue, 2, '.', ''),
            'customers' => $customers,
            'target_customers' => $targetCustomers,
            'growth_rate' => number_format((float) $growthRate, 2, '.', ''),
        ];
    }

    private function isValidDate(string $value): bool
    {
        $date = \DateTimeImmutable::createFromFormat('!Y-m-d', $value);

        return $date !== false && $date->format('Y-m-d') === $value;
    }
}
