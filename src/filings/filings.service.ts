import { Injectable } from '@nestjs/common';
import { SecClientService } from '../sec/sec-client/sec-client.service';
import { CompaniesService } from '../companies/companies.service';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class FilingsService {
  constructor(
    private readonly secClient: SecClientService,
    private readonly companiesService: CompaniesService,
  ) {}
  async getCompanyFilings(ticker: string) {
  const company = this.companiesService.findByTicker(ticker);

  if (!company) {
    throw new NotFoundException(
      `Company with ticker ${ticker} not found`,
    );
  }

  const submissions = await this.secClient.getCompanySubmissions(
    company.cik,
  );

  const recent = submissions.filings.recent;

  return recent.accessionNumber
    .map((accessionNumber, index) => {
      const accessionPath = accessionNumber.replace(/-/g, '');
      const archiveCik = Number(company.cik);

      return {
        formType: recent.form[index],
        filingDate: recent.filingDate[index],
        reportDate: recent.reportDate[index] || null,
        accessionNumber,
        documentUrl: `https://www.sec.gov/Archives/edgar/data/${archiveCik}/${accessionPath}/${recent.primaryDocument[index]}`,
      };
    })
    .sort((a, b) => b.filingDate.localeCompare(a.filingDate));
 }
}
