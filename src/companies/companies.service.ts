import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

 
  async findAll(q?: string, industry?: string) {
  return this.prisma.company.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                {
                  name: {
                    contains: q,
                    mode: 'insensitive',
                  },
                },
                {
                  city: {
                    contains: q,
                    mode: 'insensitive',
                  },
                },
                {
                  industry: {
                    contains: q,
                    mode: 'insensitive',
                  },
                },
              ],
            }
          : {},

        industry
          ? {
              industry,
            }
          : {},
      ],
    },

    orderBy: {
      createdAt: 'desc',
    },
  });
}

  async findBySlug(slug: string) {
  const company = await this.prisma.company.findUnique({
    where: { slug },
    include: {
      reviews: {
        select: { rating: true },
      },
    },
  });

  if (!company) return null;

  const ratings = company.reviews.map(r => r.rating);

  const avgRating =
    ratings.length === 0
      ? 0
      : ratings.reduce((a, b) => a + b, 0) / ratings.length;

  return {
    ...company,
    avgRating,
    reviewCount: ratings.length,
  };
}
}