<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\FaqCatalogService;
use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class FaqController
{
    public function __construct(private readonly FaqCatalogService $faqs)
    {
    }

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->faqs->adminList()]);
    }

    public function publicIndex(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->faqs->publicList()]);
    }

    public function store(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->faqs->create($request)], 201);
    }

    public function update(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return Json::write($response, ['data' => $this->faqs->update((int) $args['id'], $request)]);
    }

    public function destroy(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $this->faqs->delete((int) $args['id']);

        return Json::write($response, ['message' => 'FAQ deleted.']);
    }

    public function reorder(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $this->faqs->reorder(Json::body($request));

        return Json::write($response, ['message' => 'FAQ order saved.']);
    }
}
