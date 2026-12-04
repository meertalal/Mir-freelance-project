<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\PricingPlanService;
use App\Support\Json;
use App\Support\ValidationException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class PricingPlanController extends AdminResourceController
{
    public function __construct(private readonly PricingPlanService $plans)
    {
    }

    protected function records(): array
    {
        return $this->plans->adminList();
    }

    protected function read(int $id): array
    {
        return $this->plans->get($id)->toArray();
    }

    protected function storeRecord(array $input): array
    {
        return $this->plans->create($input)->toArray();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->plans->update($id, $input)->toArray();
    }

    protected function deleteRecord(int $id): void
    {
        $this->plans->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Pricing plan deleted.';
    }

    public function bulkPublication(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = Json::body($request);
        $ids = $body['ids'] ?? null;
        $published = $body['is_published'] ?? null;

        if (!is_array($ids) || !is_bool($published)) {
            throw new ValidationException(['body' => 'A list of plan IDs and publication state are required.']);
        }

        $validIds = [];
        foreach ($ids as $id) {
            if (!is_int($id) || $id < 1) {
                throw new ValidationException(['ids' => 'Plan IDs must be positive integers.']);
            }
            $validIds[] = $id;
        }

        return Json::write($response, ['data' => $this->plans->bulkSetPublished($validIds, $published)]);
    }
}
