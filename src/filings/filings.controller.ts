import { Controller, Get, Param } from '@nestjs/common';
import { FilingsService } from './filings.service';

@Controller('companies/:ticker/filings')
export class FilingsController {
  constructor(
    private readonly filingsService: FilingsService,
  ) {}

  @Get()
  findAll(@Param('ticker') ticker: string) {
    return this.filingsService.getCompanyFilings(ticker);
  }
}
