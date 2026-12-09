<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\TestimonialService;

final class TestimonialController extends AdminResourceController
{
    public function __construct(private readonly TestimonialService $testimonials)
    {
    }

    protected function records(): array
    {
        return $this->testimonials->adminList();
    }

    protected function read(int $id): array
    {
        return $this->testimonials->get($id)->toArray();
    }

    protected function storeRecord(array $input): array
    {
        return $this->testimonials->create($input)->toArray();
    }

    protected function updateRecord(int $id, array $input): array
    {
        return $this->testimonials->update($id, $input)->toArray();
    }

    protected function deleteRecord(int $id): void
    {
        $this->testimonials->delete($id);
    }

    protected function deletedMessage(): string
    {
        return 'Testimonial deleted.';
    }
}
