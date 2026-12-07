<?php

declare(strict_types=1);

namespace App\Support;

trait ReadsInput
{
    private function text(mixed $value): string
    {
        return Input::text($value);
    }

    private function intOrNull(mixed $value): ?int
    {
        return Input::intOrNull($value);
    }

    private function optionalInt(mixed $value): int|false|null
    {
        return Input::optionalInt($value);
    }

    private function bool(mixed $value): bool
    {
        return Input::bool($value);
    }

    private function slugify(string $value): string
    {
        return Input::slugify($value);
    }
}
