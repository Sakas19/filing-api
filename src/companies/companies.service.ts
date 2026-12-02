import { Injectable } from '@nestjs/common';

export interface Company {
  ticker: string;
  name: string;
  cik: string;
}

@Injectable()
export class CompaniesService {
  private readonly companies: Company[] = [
    { ticker: 'AAPL', name: 'Apple Inc.', cik: '0000320193' },
    { ticker: 'META', name: 'Meta Platforms, Inc.', cik: '0001326801' },
    { ticker: 'GOOGL', name: 'Alphabet Inc.', cik: '0001652044' },
    { ticker: 'AMZN', name: 'Amazon.com, Inc.', cik: '0001018724' },
    { ticker: 'NFLX', name: 'Netflix, Inc.', cik: '0001065280' },
    { ticker: 'GS', name: 'Goldman Sachs Group, Inc.', cik: '0000886982' },
  ];

  findByTicker(ticker: string): Company | undefined {
    return this.companies.find(
      (company) => company.ticker === ticker.toUpperCase(),
    );
  }
    findAll(): Company[] {
    return [...this.companies];
  }
}
