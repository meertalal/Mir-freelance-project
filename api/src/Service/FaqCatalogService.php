<?php

declare(strict_types=1);

namespace App\Service;

use App\Support\Json;
use App\Support\SortOrderWriter;
use App\Support\ValidationException;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Http\Message\ServerRequestInterface;

final class FaqCatalogService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly SortOrderWriter $order,
    ) {
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function adminList(): array
    {
        return $this->em->getConnection()->fetchAllAssociative(
            'SELECT id, category, question, answer, sort_order, is_published FROM faq_entries ORDER BY category, sort_order, id',
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function publicList(): array
    {
        return $this->em->getConnection()->fetchAllAssociative(
            'SELECT id, category, question, answer, sort_order FROM faq_entries WHERE is_published = 1 ORDER BY category, sort_order, id',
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
        $db->insert('faq_entries', $data + ['created_at' => $now, 'updated_at' => $now]);
        $row = $db->fetchAssociative('SELECT * FROM faq_entries WHERE id = ?', [$db->lastInsertId()]);

        return is_array($row) ? $row : [];
    }

    /**
     * @return array<string, mixed>
     */
    public function update(int $id, ServerRequestInterface $request): array
    {
        $data = $this->input($request);
        $data['updated_at'] = date('Y-m-d H:i:s');
        $db = $this->em->getConnection();
        $db->update('faq_entries', $data, ['id' => $id]);
        $row = $db->fetchAssociative('SELECT * FROM faq_entries WHERE id = ?', [$id]);
        if (!$row) {
            throw new \RuntimeException('FAQ not found.');
        }

        return $row;
    }

    public function delete(int $id): void
    {
        $this->em->getConnection()->delete('faq_entries', ['id' => $id]);
    }

    /**
     * @param array<string, mixed> $body
     */
    public function reorder(array $body): void
    {
        if (!is_array($body['items'] ?? null)) {
            throw new ValidationException(['items' => 'An ordered list is required.']);
        }

        $ids = [];
        foreach ($body['items'] as $item) {
            if (is_array($item) && isset($item['id'])) {
                $ids[] = (int) $item['id'];
            }
        }

        $this->order->apply($this->em->getConnection(), 'faq_entries', $ids);
    }

    /**
     * @return array<string, mixed>
     */
    private function input(ServerRequestInterface $request): array
    {
        $body = Json::body($request);
        $category = trim((string) ($body['category'] ?? 'General'));
        $question = trim((string) ($body['question'] ?? ''));
        $answer = trim((string) ($body['answer'] ?? ''));
        $errors = [];
        if ($category === '' || mb_strlen($category) > 120) {
            $errors['category'] = 'Category is required (maximum 120 characters).';
        }
        if (mb_strlen($question) < 4 || mb_strlen($question) > 500) {
            $errors['question'] = 'Question must be 4 to 500 characters.';
        }
        if (mb_strlen($answer) < 2) {
            $errors['answer'] = 'Answer is required.';
        }
        if ($errors) {
            throw new ValidationException($errors);
        }

        return [
            'category' => $category,
            'question' => $question,
            'answer' => $answer,
            'sort_order' => max(0, (int) ($body['sort_order'] ?? 0)),
            'is_published' => filter_var($body['is_published'] ?? true, FILTER_VALIDATE_BOOL),
        ];
    }
}
