<?php

declare(strict_types=1);

namespace App\Service;

use App\Support\SortOrderWriter;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;

final class AdminOpsService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly SortOrderWriter $order,
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function insights(): array
    {
        $db = $this->em->getConnection();
        $counts = [];
        foreach (['services', 'testimonials', 'case_studies', 'blog_posts', 'faq_entries'] as $table) {
            try {
                $counts[$table] = (int) $db->fetchOne("SELECT COUNT(*) FROM {$table}");
            } catch (\Throwable) {
                $counts[$table] = 0;
            }
        }
        $submissionCounts = array_fill_keys(['new', 'read', 'archived'], 0);
        try {
            foreach ($db->fetchAllAssociative('SELECT status, COUNT(*) total FROM contact_submissions WHERE deleted_at IS NULL GROUP BY status') as $row) {
                $submissionCounts[$row['status']] = (int) $row['total'];
            }
        } catch (\Throwable) {
            // Keep defaults when the submissions table is unavailable.
        }

        $trend = [];
        try {
            $from = new \DateTimeImmutable('first day of -5 months 00:00:00');
            $monthly = $db->fetchAllAssociative(
                "SELECT DATE_FORMAT(created_at, '%Y-%m') month_key, COUNT(*) total FROM contact_submissions WHERE deleted_at IS NULL AND created_at >= ? GROUP BY month_key ORDER BY month_key",
                [$from->format('Y-m-d H:i:s')],
            );
            $byMonth = [];
            foreach ($monthly as $row) {
                $byMonth[$row['month_key']] = (int) $row['total'];
            }
            for ($offset = 5; $offset >= 0; $offset--) {
                $month = (new \DateTimeImmutable('first day of this month'))->modify("-{$offset} months");
                $key = $month->format('Y-m');
                $trend[] = ['month' => $month->format('M Y'), 'count' => $byMonth[$key] ?? 0];
            }
        } catch (\Throwable) {
            for ($offset = 5; $offset >= 0; $offset--) {
                $month = (new \DateTimeImmutable('first day of this month'))->modify("-{$offset} months");
                $trend[] = ['month' => $month->format('M Y'), 'count' => 0];
            }
        }

        $recentActivity = [];
        try {
            $recentActivity = $db->fetchAllAssociative('SELECT id, admin_email, method, path, status_code, created_at FROM admin_audit_log ORDER BY id DESC LIMIT 12');
        } catch (\Throwable) {
            $recentActivity = [];
        }

        $recentInquiries = [];
        try {
            $recentInquiries = $db->fetchAllAssociative('SELECT id, full_name, email, project_type, status, created_at FROM contact_submissions WHERE deleted_at IS NULL ORDER BY id DESC LIMIT 5');
        } catch (\Throwable) {
            $recentInquiries = [];
        }

        return [
            'inquiries' => $submissionCounts,
            'trend' => $trend,
            'content' => $counts,
            'recent_activity' => $recentActivity,
            'recent_inquiries' => $recentInquiries,
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function audit(): array
    {
        try {
            return $this->em->getConnection()->fetchAllAssociative(
                'SELECT id, admin_email, method, path, status_code, created_at FROM admin_audit_log ORDER BY id DESC LIMIT 200',
            );
        } catch (\Throwable) {
            return [];
        }
    }

    /**
     * @param array<string, mixed> $body
     */
    public function reorderContent(array $body): void
    {
        $tables = ['services' => 'services', 'testimonials' => 'testimonials', 'portfolio' => 'case_studies'];
        if (!isset($tables[$body['type'] ?? '']) || !is_array($body['ids'] ?? null)) {
            throw new ValidationException(['items' => 'A supported content type and ordered IDs are required.']);
        }

        $this->order->apply($this->em->getConnection(), $tables[$body['type']], array_values($body['ids']));
    }

    /**
     * @return array<string, mixed>
     */
    public function backup(): array
    {
        $db = $this->em->getConnection();
        $tables = ['admins', 'admin_tokens', 'site_settings', 'services', 'testimonials', 'case_studies', 'blog_posts', 'contact_submissions', 'feedback_forms', 'uploaded_files', 'faq_entries', 'country_markets', 'pricing_plans', 'pricing_settings', 'page_seo', 'url_redirects', 'admin_audit_log'];
        $snapshot = ['format' => 'mir-talal-backup-v1', 'created_at' => (new \DateTimeImmutable())->format(\DATE_ATOM), 'tables' => []];
        foreach ($tables as $table) {
            try {
                $snapshot['tables'][$table] = $db->fetchAllAssociative("SELECT * FROM {$table}");
            } catch (\Throwable) {
                $snapshot['tables'][$table] = [];
                $snapshot['skipped_tables'][] = $table;
            }
        }

        return $snapshot;
    }
}
