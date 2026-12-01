import { Controller, Get, Param } from '@nestjs/common';
import { FilingsService } from './filings.service';
import { Query } from '@nestjs/common';
import { FilingQueryDto } from './dto/filing-query.dto';

@Controller('companies/:ticker/filings')
export class FilingsController {
  constructor(
    private readonly filingsService: FilingsService,
  ) {}

@Get()
findAll(
  @Param('ticker') ticker: string,
  @Query() query: FilingQueryDto,
) {
  return this.filingsService.getCompanyFilings(ticker, query);
}
}
