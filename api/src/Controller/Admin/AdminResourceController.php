<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Support\Json;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

abstract class AdminResourceController
{
    /**
     * @return list<array<string, mixed>>
     */
    abstract protected function records(): array;

    /**
     * @return array<string, mixed>
     */
    abstract protected function read(int $id): array;

    /**
     * @param array<string, mixed> $input
     * @return array<string, mixed>
     */
    abstract protected function storeRecord(array $input): array;

    /**
     * @param array<string, mixed> $input
     * @return array<string, mixed>
     */
    abstract protected function updateRecord(int $id, array $input): array;

    abstract protected function deleteRecord(int $id): void;

    abstract protected function deletedMessage(): string;

    /**
     * @return array<string, mixed>|null
     */
    protected function indexMeta(): ?array
    {
        return null;
    }

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $payload = ['data' => $this->records()];
        $meta = $this->indexMeta();

        if ($meta !== null) {
            $payload['meta'] = $meta;
        }

        return Json::write($response, $payload);
    }

    public function show(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return Json::write($response, ['data' => $this->read((int) $args['id'])]);
    }

    public function store(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return Json::write($response, ['data' => $this->storeRecord(Json::body($request))], 201);
    }

    public function update(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return Json::write($response, [
            'data' => $this->updateRecord((int) $args['id'], Json::body($request)),
        ]);
    }

    public function destroy(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $this->deleteRecord((int) $args['id']);

        return Json::write($response, ['message' => $this->deletedMessage()]);
    }
}
