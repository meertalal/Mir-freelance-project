<?php

declare(strict_types=1);

namespace App\Controller;

use App\Service\PricingPlanService;
use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class PricingPlanController
{
    public function __construct(private readonly PricingPlanService $plans) {}

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->plans->publicList()]);
    }
}
