import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';

@Controller('companies')
export class CompaniesController {
  constructor(
    private readonly companiesService: CompaniesService,
  ) {}

  @Get(':ticker')
  findByTicker(@Param('ticker') ticker: string) {
    const company = this.companiesService.findByTicker(ticker);

    if (!company) {
      throw new NotFoundException(
        `Company with ticker ${ticker} not found`,
      );
    }

    return company;
  }
}