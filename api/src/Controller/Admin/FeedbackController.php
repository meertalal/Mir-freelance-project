<?php

declare(strict_types=1);

namespace App\Controller\Admin;

use App\Service\FeedbackFormService;
use App\Entity\Admin;
use DateTimeImmutable;
use App\Support\Json;
use App\Support\ValidationException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

final class FeedbackController
{
    public function __construct(private readonly FeedbackFormService $feedbackForms) {}

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $params = $request->getQueryParams();
        $status = isset($params['status']) && $params['status'] !== '' ? (string) $params['status'] : null;
        $limit = min(100, max(1, (int) ($params['limit'] ?? 20)));
        $page = max(1, (int) ($params['page'] ?? 1));
        $search = isset($params['search']) ? trim((string) $params['search']) : '';
        $rating = isset($params['rating']) ? (int) $params['rating'] : 0;
        if ($rating < 0 || $rating > 5) {
            throw new ValidationException(['rating' => 'Rating must be between 1 and 5.']);
        }
        $from = null;
        if (isset($params['from']) && $params['from'] !== '') {
            $fromValue = (string) $params['from'];
            $parsedFrom = DateTimeImmutable::createFromFormat('!Y-m-d', $fromValue);
            if ($parsedFrom === false || $parsedFrom->format('Y-m-d') !== $fromValue) {
                throw new ValidationException(['from' => 'Date must use the YYYY-MM-DD format.']);
            }
            $from = $parsedFrom;
        }

        return Json::write($response, [
            'data' => $this->feedbackForms->list($status, $limit, $page, $search, $rating, $from),
            'meta' => [
                'total' => $this->feedbackForms->count($status, $search, $rating, $from),
                'page' => $page,
                'per_page' => $limit,
                'average_rating' => round($this->feedbackForms->averageRating($from), 1),
                'status_counts' => $this->feedbackForms->statusCounts($from),
            ],
        ]);
    }

    public function show(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return Json::write($response, [
            'data' => $this->feedbackForms->get((int) $args['id'])->toArray(),
        ]);
    }

    public function updateStatus(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $body = $request->getParsedBody();

        if (!is_array($body) || !isset($body['status'])) {
            throw new ValidationException(['status' => 'A status value is required.']);
        }

        $notes = isset($body['notes']) ? trim((string) $body['notes']) : '';
        $reason = isset($body['reason']) ? trim((string) $body['reason']) : '';
        if ($reason !== '') {
            // Replace any previous leading "Reason: ..." line instead of stacking duplicates on re-moderation.
            $notesWithoutReason = preg_replace('/\AReason:\s*[^\r\n]*(?:\r?\n){0,2}/u', '', $notes) ?? $notes;
            $notesWithoutReason = ltrim($notesWithoutReason);
            $notes = 'Reason: ' . $reason . ($notesWithoutReason !== '' ? "\n\n" . $notesWithoutReason : '');
        }
        $admin = $request->getAttribute('admin');
        $reviewerId = $admin instanceof Admin ? (int) $admin->getId() : 0;

        $feedback = $this->feedbackForms->updateStatus(
            (int) $args['id'],
            (string) $body['status'],
            $reviewerId,
            $notes
        );

        return Json::write($response, ['data' => $feedback->toArray()]);
    }

    public function destroy(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $this->feedbackForms->delete((int) $args['id']);

        return Json::write($response, ['message' => 'Feedback deleted.']);
    }
}
