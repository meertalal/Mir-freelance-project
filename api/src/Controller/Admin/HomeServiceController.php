<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\HomeServiceCatalogService;
use App\Support\Json;
use App\Support\ValidationException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class HomeServiceController extends AdminResourceController
{
    public function __construct(private readonly HomeServiceCatalogService $homeServices)
    {
    }

    protected function records(): array
    {
        return $this->homeServices->adminList();
    }

    protected function read(int $id): array
    {
        return $this->homeServices->get($id)->toArrayAdmin();
    }

    protected function storeRecord(array $input): array
    {
        return $this->homeServices->create($input)->toArrayAdmin();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->homeServices->update($id, $input)->toArrayAdmin();
    }

    protected function deleteRecord(int $id): void
    {
        $this->homeServices->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Home service deleted.';
    }

    public function reorder(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = Json::body($request);
        $ids = $body['ids'] ?? null;

        if (!is_array($ids) || $ids === []) {
            throw new ValidationException(['ids' => 'An ordered list of home service IDs is required.']);
        }

        $this->homeServices->reorder(array_map(static fn ($id): int => (int) $id, $ids));

        return Json::write($response, ['message' => 'Home service order saved.']);
    }
}