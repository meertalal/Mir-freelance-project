<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\PricingPlan;
use Doctrine\ORM\EntityManagerInterface;

final class PricingPlanRepository
{
    public function __construct(private readonly EntityManagerInterface $em) {}

    public function find(int $id): ?PricingPlan
    {
        return $this->em->find(PricingPlan::class, $id);
    }

    public function findByPlanKey(string $key): ?PricingPlan
    {
        return $this->em->getRepository(PricingPlan::class)->findOneBy(['planKey' => $key]);
    }

    /** @param list<int> $ids
     *  @return list<PricingPlan>
     */
    public function findByIds(array $ids): array
    {
        /** @var list<PricingPlan> $plans */
        $plans = $this->em->createQueryBuilder()
            ->select('p')
            ->from(PricingPlan::class, 'p')
            ->where('p.id IN (:ids)')
            ->setParameter('ids', $ids)
            ->getQuery()
            ->getResult();

        return $plans;
    }

    /** @return list<PricingPlan> */
    public function all(bool $publishedOnly = false): array
    {
        $qb = $this->em->createQueryBuilder()
            ->select('p')
            ->from(PricingPlan::class, 'p')
            ->orderBy('p.sortOrder', 'ASC')
            ->addOrderBy('p.id', 'ASC');

        if ($publishedOnly) {
            $qb->andWhere('p.isPublished = true')
                ->andWhere('p.isActive = true');
        }

        /** @var list<PricingPlan> $plans */
        return $qb->getQuery()->getResult();
    }

    public function nextSortOrder(): int
    {
        $max = $this->em->createQueryBuilder()
            ->select('MAX(p.sortOrder)')
            ->from(PricingPlan::class, 'p')
            ->getQuery()
            ->getSingleScalarResult();

        return $max === null ? 0 : ((int) $max) + 10;
    }

    public function save(PricingPlan $plan): void
    {
        $this->em->persist($plan);
        $this->em->flush();
    }

    public function remove(PricingPlan $plan): void
    {
        $this->em->remove($plan);
        $this->em->flush();
    }
}
