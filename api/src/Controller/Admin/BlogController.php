<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\BlogPostService;

final class BlogController extends AdminResourceController
{
    public function __construct(private readonly BlogPostService $blogPosts)
    {
    }

    protected function records(): array
    {
        return $this->blogPosts->adminList();
    }

    protected function read(int $id): array
    {
        return $this->blogPosts->get($id)->toArray();
    }

    protected function storeRecord(array $input): array
    {
        return $this->blogPosts->create($input)->toArray();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->blogPosts->update($id, $input)->toArray();
    }

    protected function deleteRecord(int $id): void
    {
        $this->blogPosts->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Blog post deleted.';
    }

    protected function indexMeta(): ?array
    {
        return [
            'status_counts' => $this->blogPosts->statusCounts(),
            'categories' => $this->blogPosts->categories(),
        ];
    }
}
