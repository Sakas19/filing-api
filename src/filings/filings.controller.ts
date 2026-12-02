import { Controller,Get,Param,Query} from '@nestjs/common';

import { FilingsService } from './filings.service';
import { FilingQueryDto } from './dto/filing-query.dto';

@Controller()
export class FilingsController {
  constructor(
    private readonly filingsService: FilingsService,
  ) {}

  @Get('companies/:ticker/filings')
  findAll(
    @Param('ticker') ticker: string,
    @Query() query: FilingQueryDto,
  ) {
    return this.filingsService.getCompanyFilings(ticker, query);
  }

  @Get('filings/:accessionNumber')
  findOne(
    @Param('accessionNumber') accessionNumber: string,
  ) {
    return this.filingsService.getFilingByAccessionNumber(
      accessionNumber,
    );
  }
}
