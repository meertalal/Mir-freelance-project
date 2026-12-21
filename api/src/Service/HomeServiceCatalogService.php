<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\HomeService;
use App\Repository\HomeServiceRepository;
use App\Support\ApiException;
use App\Support\ReadsInput;
use App\Support\ValidationException;

final class HomeServiceCatalogService
{
    use ReadsInput;

    public function __construct(private readonly HomeServiceRepository $services)
    {
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function publicList(): array
    {
        return array_map(
            static fn (HomeService $homeService): array => $homeService->toArray(),
            $this->services->all(true),
        );
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function adminList(): array
    {
        return array_map(
            static fn (HomeService $homeService): array => $homeService->toArrayAdmin(),
            $this->services->all(),
        );
    }

    public function get(int $id): HomeService
    {
        $homeService = $this->services->find($id);

        if ($homeService === null) {
            throw new ApiException('Home service not found.', 404);
        }

        return $homeService;
    }

    /**
     * @param array<string, mixed> $input
     */
    public function create(array $input): HomeService
    {
        $homeService = new HomeService();
        $homeService->setSortOrder($this->services->nextSortOrder());
        $this->hydrate($homeService, $input);

        $this->services->save($homeService);

        return $homeService;
    }

    /**
     * @param array<string, mixed> $input
     */
    public function update(int $id, array $input): HomeService
    {
        $homeService = $this->get($id);
        $this->hydrate($homeService, $input);
        $homeService->touch();
        $this->services->save($homeService);

        return $homeService;
    }

    public function delete(int $id): void
    {
        $this->services->remove($this->get($id));
    }

    /**
     * @param list<int> $ids
     */
    public function reorder(array $ids): void
    {
        $this->services->reorder($ids);
    }

    /**
     * @param array<string, mixed> $input
     */
    private function hydrate(HomeService $homeService, array $input): void
    {
        $errors = [];

        $title = $this->text($input['title'] ?? $homeService->getTitle());
        if (mb_strlen($title) < 2 || mb_strlen($title) > 120) {
            $errors['title'] = 'Title must be 2 to 120 characters.';
        }

        $description = $this->text($input['description'] ?? $homeService->getDescription());
        if (mb_strlen($description) < 5 || mb_strlen($description) > 500) {
            $errors['description'] = 'Description must be 5 to 500 characters.';
        }

        $image = $this->text($input['image'] ?? $homeService->getImage());
        if (mb_strlen($image) > 255) {
            $errors['image'] = 'Image path is too long.';
        }

        $imageAlt = $this->text($input['image_alt'] ?? $homeService->getImageAlt());
        if (mb_strlen($imageAlt) > 255) {
            $errors['image_alt'] = 'Image alt text is too long.';
        }

        $linkUrl = $this->text($input['link_url'] ?? $homeService->getLinkUrl());
        if ($linkUrl === '') {
            $linkUrl = '/services';
        }
        if (mb_strlen($linkUrl) > 255) {
            $errors['link_url'] = 'Page link is too long.';
        }

        $sortOrder = $this->intOrNull($input['sort_order'] ?? null) ?? $homeService->getSortOrder();
        if ($sortOrder < 0 || $sortOrder > 100000) {
            $errors['sort_order'] = 'Sort order must be between 0 and 100000.';
        }

        $isActive = $this->bool($input['is_active'] ?? $homeService->isActive());

        if ($errors !== []) {
            throw new ValidationException($errors);
        }

        $homeService->setTitle($title);
        $homeService->setDescription($description);
        $homeService->setImage($image);
        $homeService->setImageAlt($imageAlt);
        $homeService->setLinkUrl($linkUrl);
        $homeService->setSortOrder($sortOrder);
        $homeService->setActive($isActive);
    }
}