import { Module } from '@nestjs/common';
import { FilingsController } from './filings.controller';
import { FilingsService } from './filings.service';
import { SecModule } from '../sec/sec.module';
import { CompaniesModule } from '../companies/companies.module';

@Module({
  imports: [SecModule, CompaniesModule],
  controllers: [FilingsController],
  providers: [FilingsService],
})
export class FilingsModule {}