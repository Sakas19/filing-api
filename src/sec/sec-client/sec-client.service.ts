import { BadGatewayException, Injectable } from '@nestjs/common';

export interface SecSubmissionsResponse {
  cik: string;
  name: string;
  tickers: string[];
  filings: {
    recent: {
      accessionNumber: string[];
      filingDate: string[];
      reportDate: string[];
      form: string[];
      primaryDocument: string[];
    };
  };
}

@Injectable()
export class SecClientService {
  async getCompanySubmissions(
    cik: string,
  ): Promise<SecSubmissionsResponse> {
    const formattedCik = cik.padStart(10, '0');

    const url = `https://data.sec.gov/submissions/CIK${formattedCik}.json`;

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'QuartrFilingsAPI/1.0 sarvnaz.kasaei@gmail.com',
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new BadGatewayException(
          `SEC API returned status ${response.status}`,
        );
      }

      return (await response.json()) as SecSubmissionsResponse;
    } catch (error) {
      if (error instanceof BadGatewayException) {
        throw error;
      }

      throw new BadGatewayException(
        'Unable to communicate with SEC EDGAR',
      );
    }
  }
}
