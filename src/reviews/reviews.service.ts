import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateReviewDto) {
    return this.prisma.review.create({
      data: {
            companyId: dto.companyId,
            anonId: dto.anonId,

            title: dto.title,
            pros: dto.pros,
            cons: dto.cons,
            advice: dto.advice,

            rating: dto.rating,
            workLife: dto.workLife,
            salary: dto.salary,
            management: dto.management,
            },
    });
  }

  async findAll() {
    return this.prisma.review.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

async findByCompany(companyId: string, sort: string) {
  const orderBy =
    sort === "highest"
      ? { rating: "desc" as const }
      : sort === "lowest"
      ? { rating: "asc" as const }
      : { createdAt: "desc" as const };

  return this.prisma.review.findMany({
    where: { companyId },
    orderBy,
  });
}
}