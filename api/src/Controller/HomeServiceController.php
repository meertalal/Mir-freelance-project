<?php

declare(strict_types=1);

namespace App\Controller;

use App\Service\HomeServiceCatalogService;
use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class HomeServiceController
{
    public function __construct(private readonly HomeServiceCatalogService $services)
    {
    }

    public function home(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->services->publicList()]);
    }
}