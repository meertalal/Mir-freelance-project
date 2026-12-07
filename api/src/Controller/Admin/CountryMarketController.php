<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\CountryMarketService;
use App\Support\Json;
use App\Support\ValidationException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class CountryMarketController
{
    public function __construct(private readonly CountryMarketService $countries)
    {
    }

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->countries->adminList()]);
    }

    public function publicIndex(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->countries->publicList()]);
    }

    public function store(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->countries->create($request)], 201);
    }

    public function update(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return Json::write($response, ['data' => $this->countries->update((int) $args['id'], $request)]);
    }

    public function destroy(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $this->countries->delete((int) $args['id']);

        return Json::write($response, ['message' => 'Country deleted.']);
    }

    public function reorder(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = Json::body($request);
        if (!is_array($body['ids'] ?? null)) {
            throw new ValidationException(['ids' => 'An ordered list of country IDs is required.']);
        }

        $this->countries->reorder(array_values($body['ids']));

        return Json::write($response, ['message' => 'Country order saved.']);
    }
}
