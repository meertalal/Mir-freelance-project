<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\CaseStudyService;

final class CaseStudyController extends AdminResourceController
{
    public function __construct(private readonly CaseStudyService $caseStudies)
    {
    }

    protected function records(): array
    {
        return $this->caseStudies->adminList();
    }

    protected function read(int $id): array
    {
        return $this->caseStudies->get($id)->toArray();
    }

    protected function storeRecord(array $input): array
    {
        return $this->caseStudies->create($input)->toArray();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->caseStudies->update($id, $input)->toArray();
    }

    protected function deleteRecord(int $id): void
    {
        $this->caseStudies->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Case study deleted.';
    }

    protected function indexMeta(): ?array
    {
        return [
            'status_counts' => $this->caseStudies->statusCounts(),
        ];
    }
}
