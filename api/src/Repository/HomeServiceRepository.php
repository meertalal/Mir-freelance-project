<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\HomeService;
use Doctrine\ORM\EntityManagerInterface;

final class HomeServiceRepository
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    public function find(int $id): ?HomeService
    {
        return $this->em->find(HomeService::class, $id);
    }

    /**
     * @return list<HomeService>
     */
    public function all(bool $activeOnly = false): array
    {
        $qb = $this->em->createQueryBuilder()
            ->select('h')
            ->from(HomeService::class, 'h')
            ->orderBy('h.sortOrder', 'ASC')
            ->addOrderBy('h.id', 'ASC');

        if ($activeOnly) {
            $qb->andWhere('h.isActive = true');
        }

        /** @var list<HomeService> $homeServices */
        $homeServices = $qb->getQuery()->getResult();

        return $homeServices;
    }

    public function nextSortOrder(): int
    {
        $max = $this->em->createQueryBuilder()
            ->select('MAX(h.sortOrder)')
            ->from(HomeService::class, 'h')
            ->getQuery()
            ->getSingleScalarResult();

        return $max === null ? 0 : ((int) $max) + 10;
    }

    public function save(HomeService $homeService): void
    {
        $this->em->persist($homeService);
        $this->em->flush();
    }

    public function remove(HomeService $homeService): void
    {
        $this->em->remove($homeService);
        $this->em->flush();
    }

    /**
     * @param list<int> $ids
     */
    public function reorder(array $ids): void
    {
        $db = $this->em->getConnection();
        $db->beginTransaction();

        try {
            foreach (array_values($ids) as $index => $id) {
                $db->update('home_services', ['sort_order' => ($index + 1) * 10], ['id' => (int) $id]);
            }
            $db->commit();
        } catch (\Throwable $error) {
            $db->rollBack();
            throw $error;
        }
    }
}