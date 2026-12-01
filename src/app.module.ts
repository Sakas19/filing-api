import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CompaniesModule } from './companies/companies.module';
import { FilingsModule } from './filings/filings.module';
import { SecModule } from './sec/sec.module';

@Module({
  imports: [CompaniesModule, FilingsModule, SecModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
