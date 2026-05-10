import { Controller, Get, Param, Query } from '@nestjs/common';
import { CompaniesService } from './companies.service';

@Controller('companies')
export class CompaniesController {

    constructor(private companyService: CompaniesService) {}
@Get()
findAll(
  @Query('q') q?: string,
  @Query('industry') industry?: string,
) {
  return this.companyService.findAll(q, industry);
}

@Get(":slug")
findBySlug(@Param("slug") slug: string) {
  return this.companyService.findBySlug(slug);
}


}
