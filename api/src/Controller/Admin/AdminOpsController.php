<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\AdminOpsService;
use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class AdminOpsController
{
    public function __construct(private readonly AdminOpsService $ops)
    {
    }

    public function insights(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->ops->insights()]);
    }

    public function audit(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->ops->audit()]);
    }

    public function reorderContent(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $this->ops->reorderContent(Json::body($request));

        return Json::write($response, ['message' => 'Content order saved.']);
    }

    public function backup(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $response->getBody()->write(json_encode(
            $this->ops->backup(),
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
        ));

        return $response
            ->withHeader('Content-Type', 'application/json; charset=utf-8')
            ->withHeader('Content-Disposition', 'attachment; filename="mir-talal-backup-' . date('Y-m-d-His') . '.json"');
    }
}
