<?php

declare(strict_types=1);

namespace App\Support;

use Doctrine\DBAL\Connection;

final class SortOrderWriter
{
    private const TABLES = [
        'services',
        'testimonials',
        'case_studies',
        'country_markets',
        'faq_entries',
    ];

    /**
     * @param list<int|string> $ids
     */
    public function apply(Connection $db, string $table, array $ids): void
    {
        if (!in_array($table, self::TABLES, true)) {
            throw new \InvalidArgumentException('Unsupported sort table.');
        }

        $db->beginTransaction();

        try {
            foreach (array_values($ids) as $index => $id) {
                $db->update($table, ['sort_order' => ($index + 1) * 10], ['id' => (int) $id]);
            }
            $db->commit();
        } catch (\Throwable $error) {
            $db->rollBack();
            throw $error;
        }
    }
}
