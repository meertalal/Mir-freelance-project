<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\SeoContentService;
use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class SeoController
{
    public function __construct(private readonly SeoContentService $seo)
    {
    }

    public function pages(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->seo->pages()]);
    }

    public function publicPage(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, [
            'data' => $this->seo->publicPage((string) ($request->getQueryParams()['path'] ?? '/')),
        ]);
    }

    public function savePage(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->seo->savePage($request)]);
    }

    public function redirects(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->seo->redirects()]);
    }

    public function publicRedirects(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->seo->publicRedirects()]);
    }

    public function createRedirect(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->seo->createRedirect($request)], 201);
    }

    public function deleteRedirect(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $this->seo->deleteRedirect((int) $args['id']);

        return Json::write($response, ['message' => 'Redirect deleted.']);
    }
}
