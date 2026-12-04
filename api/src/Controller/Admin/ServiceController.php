<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\ServiceCatalogService;

final class ServiceController extends AdminResourceController
{
    public function __construct(private readonly ServiceCatalogService $services)
    {
    }

    protected function records(): array
    {
        return $this->services->adminList();
    }

    protected function read(int $id): array
    {
        return $this->services->get($id)->toArray();
    }

    protected function storeRecord(array $input): array
    {
        return $this->services->create($input)->toArray();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->services->update($id, $input)->toArray();
    }

    protected function deleteRecord(int $id): void
    {
        $this->services->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Service deleted.';
    }
}
