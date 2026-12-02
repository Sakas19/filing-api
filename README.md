# Filings API

A small read-only REST API that exposes SEC filings from EDGAR for Apple, Meta,
Alphabet, Amazon, Netflix and Goldman Sachs. Built with TypeScript and NestJS.

## Requirements
- Node.js 18+ (uses the built-in `fetch`)
- npm

## Setup and run
```bash
npm install
cp .env.example .env     # set SEC_USER_AGENT="Your Name your.email@example.com"
npm run start:dev        # runs on http://localhost:3000
```
The SEC requires a `User-Agent` that identifies you, so set it before running.

## Endpoints

### Look up a company
`GET /companies/:ticker`
```bash
curl http://localhost:3000/companies/AAPL
```

### List filings (newest first, filtered, paginated)
`GET /companies/:ticker/filings`

| Param  | Description                        | Default |
|--------|------------------------------------|---------|
| form   | Form type, e.g. `10-K`, `8-K`      | all     |
| from   | Filing date from (`YYYY-MM-DD`)    | none    |
| to     | Filing date to (`YYYY-MM-DD`)      | none    |
| limit  | Page size (max 100)                | 20      |
| offset | Number of items to skip            | 0       |

```bash
curl "http://localhost:3000/companies/AAPL/filings?form=10-K&from=2022-01-01&limit=5"
```
Response:
```json
{
  "data": [
    {
      "formType": "10-K",
      "filingDate": "2024-11-01",
      "reportDate": "2024-09-28",
      "accessionNumber": "0000320193-24-000123",
      "documentUrl": "https://www.sec.gov/Archives/edgar/data/320193/..."
    }
  ],
  "total": 12,
  "limit": 5,
  "offset": 0
}
```

### Get one filing
`GET /filings/:accessionNumber`
```bash
curl http://localhost:3000/filings/0000320193-24-000123
```

## Errors
| Status | When                                         |
|--------|----------------------------------------------|
| 400    | Invalid date, `from` after `to`, bad `limit` |
| 404    | Unknown ticker or accession number           |
| 502    | SEC EDGAR request failed                     |

## Project structure
```
src/
  sec/        EDGAR client: fetch, parse, cache
  companies/  Ticker lookup
  filings/    Public filings endpoints, filtering, pagination
```
The `sec` module is the only place that knows about EDGAR. The other modules use
our own `Filing` type, so EDGAR's format is hidden from API customers.

## Limitations & Future Improvements

The following improvements are potential next steps and are not part of the current implementation:

**Extended filing history:** Retrieve older SEC filings using additional submission-history files.
**Automated testing:** Add unit tests for data mapping, filtering, pagination, and accession number lookups, along with integration tests using a mocked SEC client.
**Improved resilience:** Introduce bounded retries and exponential backoff to handle temporary SEC API failures.
**Caching strategy:** Evaluate caching options and define an appropriate refresh strategy if caching is introduced.
**API documentation:** Add OpenAPI/Swagger documentation and API versioning to support future external consumers.
**Pagination improvements:** Consider cursor-based pagination if consistent traversal is needed while new filings are being added.