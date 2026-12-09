<?php

declare(strict_types=1);

namespace App\Service;

use App\Support\Json;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Http\Message\ServerRequestInterface;

final class SeoContentService
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function pages(): array
    {
        return $this->em->getConnection()->fetchAllAssociative('SELECT * FROM page_seo ORDER BY path');
    }

    /**
     * @return array<string, mixed>|null
     */
    public function publicPage(string $path): ?array
    {
        $path = $this->path($path);
        $db = $this->em->getConnection();
        $row = $db->fetchAssociative('SELECT * FROM page_seo WHERE path = ?', [$path]);
        if ($row) {
            return $row;
        }

        foreach ($db->fetchAllAssociative("SELECT * FROM page_seo WHERE path LIKE '%:%'") as $candidate) {
            $pattern = preg_replace('/:[a-zA-Z][a-zA-Z0-9_]*/', '[^/]+', preg_quote($candidate['path'], '#'));
            if (is_string($pattern) && preg_match('#^' . str_replace('\\/', '/', $pattern) . '$#', $path) === 1) {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * @return array<string, mixed>
     */
    public function savePage(ServerRequestInterface $request): array
    {
        $body = Json::body($request);
        $path = $this->path((string) ($body['path'] ?? ''));
        $title = trim((string) ($body['title'] ?? ''));
        $description = trim((string) ($body['description'] ?? ''));
        $ogTitle = trim((string) ($body['og_title'] ?? ''));
        $ogDescription = trim((string) ($body['og_description'] ?? ''));
        $ogImage = trim((string) ($body['og_image'] ?? ''));
        $errors = [];
        if (mb_strlen($title) > 200 || mb_strlen($ogTitle) > 200) {
            $errors['title'] = 'Titles must be 200 characters or fewer.';
        }
        if (mb_strlen($description) > 320 || mb_strlen($ogDescription) > 320) {
            $errors['description'] = 'Descriptions must be 320 characters or fewer.';
        }
        if (mb_strlen($ogImage) > 255) {
            $errors['og_image'] = 'Image path is too long.';
        }
        if ($errors) {
            throw new ValidationException($errors);
        }
        $now = date('Y-m-d H:i:s');
        $db = $this->em->getConnection();
        $db->executeStatement(
            'INSERT INTO page_seo (path,title,description,og_title,og_description,og_image,updated_at) VALUES (?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title),description=VALUES(description),og_title=VALUES(og_title),og_description=VALUES(og_description),og_image=VALUES(og_image),updated_at=VALUES(updated_at)',
            [$path, $title, $description, $ogTitle, $ogDescription, $ogImage, $now],
        );
        $row = $db->fetchAssociative('SELECT * FROM page_seo WHERE path = ?', [$path]);

        return is_array($row) ? $row : [];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function redirects(): array
    {
        return $this->em->getConnection()->fetchAllAssociative('SELECT * FROM url_redirects ORDER BY id DESC');
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function publicRedirects(): array
    {
        return $this->em->getConnection()->fetchAllAssociative('SELECT from_path, to_path, status_code FROM url_redirects');
    }

    /**
     * @return array<string, mixed>
     */
    public function createRedirect(ServerRequestInterface $request): array
    {
        $body = Json::body($request);
        $from = $this->path((string) ($body['from_path'] ?? ''));
        $to = $this->path((string) ($body['to_path'] ?? ''));
        if ($from === '/' || $to === '/' || $from === $to) {
            throw new ValidationException(['from_path' => 'Choose different, non-root paths.']);
        }
        $status = (int) ($body['status_code'] ?? 301);
        if (!in_array($status, [301, 302], true)) {
            throw new ValidationException(['status_code' => 'Redirect status must be 301 or 302.']);
        }
        $db = $this->em->getConnection();
        $db->insert('url_redirects', ['from_path' => $from, 'to_path' => $to, 'status_code' => $status, 'created_at' => date('Y-m-d H:i:s')]);
        $row = $db->fetchAssociative('SELECT * FROM url_redirects WHERE id = ?', [$db->lastInsertId()]);

        return is_array($row) ? $row : [];
    }

    public function deleteRedirect(int $id): void
    {
        $this->em->getConnection()->delete('url_redirects', ['id' => $id]);
    }

    private function path(string $path): string
    {
        $path = trim($path);
        if ($path === '' || $path[0] !== '/' || str_starts_with($path, '//') || str_contains($path, '?') || str_contains($path, '#') || str_contains($path, '..')) {
            throw new ValidationException(['path' => 'Use a local path starting with / and without query or fragment.']);
        }

        return rtrim($path, '/') ?: '/';
    }
}
