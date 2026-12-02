import { Injectable } from '@nestjs/common';
import { SecClientService } from '../sec/sec-client/sec-client.service';
import { CompaniesService } from '../companies/companies.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { FilingQueryDto } from './dto/filing-query.dto';


@Injectable()
export class FilingsService {
  constructor(
    private readonly secClient: SecClientService,
    private readonly companiesService: CompaniesService,
  ) {}
async getCompanyFilings(
  ticker: string,
  query: FilingQueryDto,
) {
  const company = this.companiesService.findByTicker(ticker);

  if (!company) {
    throw new NotFoundException(
      `Company with ticker ${ticker} not found`,
    );
  }

  if (query.from && query.to && query.from > query.to) {
    throw new BadRequestException(
      'Start date cannot be later than end date',
    );
  }

  const submissions = await this.secClient.getCompanySubmissions(
    company.cik,
  );

  const recent = submissions.filings.recent;

  const filings = recent.accessionNumber
    .map((accessionNumber, index) => {
      const accessionPath = accessionNumber.replace(/-/g, '');
      const archiveCik = company.cik.replace(/^0+/, '');

      return {
        formType: recent.form[index],
        filingDate: recent.filingDate[index],
        reportDate: recent.reportDate[index] || null,
        accessionNumber,
        documentUrl: `https://www.sec.gov/Archives/edgar/data/${archiveCik}/${accessionPath}/${recent.primaryDocument[index]}`,
      };
    })
    .filter((filing) =>
      !query.formType || filing.formType === query.formType,
    )
    .filter((filing) =>
      !query.from || filing.filingDate >= query.from,
    )
    .filter((filing) =>
      !query.to || filing.filingDate <= query.to,
    )
    .sort((a, b) =>
      b.filingDate.localeCompare(a.filingDate),
    );

  const total = filings.length;
  const limit = query.limit ?? 20;
  const offset = query.offset ?? 0;

  const data = filings.slice(offset, offset + limit);

  return {
    data,
    pagination: {
      limit,
      offset,
      total,
      hasMore: offset + data.length < total,
    },
  };
}
async getFilingByAccessionNumber(
  accessionNumber: string,
) {
  for (const company of this.companiesService.findAll()) {
    const submissions = await this.secClient.getCompanySubmissions(
      company.cik,
    );

    const recent = submissions.filings.recent;

    const filingIndex = recent.accessionNumber.findIndex(
      (number) => number === accessionNumber,
    );

    if (filingIndex !== -1) {
      const accessionPath = accessionNumber.replace(/-/g, '');
      const archiveCik = company.cik.replace(/^0+/, '');

      return {
        formType: recent.form[filingIndex],
        filingDate: recent.filingDate[filingIndex],
        reportDate: recent.reportDate[filingIndex] || null,
        accessionNumber,
        documentUrl: `https://www.sec.gov/Archives/edgar/data/${archiveCik}/${accessionPath}/${recent.primaryDocument[filingIndex]}`,
      };
    }
  }

  throw new NotFoundException(
    `Filing with accession number ${accessionNumber} not found`,
  );
  }
}

