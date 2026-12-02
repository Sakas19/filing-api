# AI Prompt Log — SEC Filings API

## Project

A read-only REST API built with TypeScript and NestJS that exposes SEC EDGAR filings for six companies: Apple, Meta, Alphabet, Amazon, Netflix, and Goldman Sachs.

## AI tool used

- **Tool:** ChatGPT (OpenAI)
- **How it was used:** As a pair-programming and learning assistant for understanding the assignment and SEC EDGAR, discussing architecture, generating implementation suggestions, and investigating build/runtime errors.

## Scope and accuracy of this log

This is a concise record of representative interactions and the assistance provided; it is **not a complete verbatim transcript** of the ChatGPT conversation. Quoted prompts below are reproduced from the conversation where available. Other entries are summaries of related follow-up questions and debugging exchanges. The implementation and verification notes should be updated to reflect the final code that is actually submitted.

---

## 1. Understanding the assignment and SEC EDGAR

### Representative prompts

- “What can you tell me about this task? What is asking me? What are the key points? And can you tell me a little bit more about SEC and Edgar API?”
- “Okay, describe to me what is SEC Edgar API as if we do it for a ten years old.”
- “So basically SEC Edgar is our data source, right?”

### AI assistance

ChatGPT explained the assignment requirements, the roles of the SEC and EDGAR, the distinction between a ticker and a CIK, and the purpose of the SEC Company Submissions endpoint. It also pointed me to Apple's public submissions JSON so I could inspect the actual upstream response.

### My actions and decisions

- I reviewed the assignment and identified the three required API capabilities: company lookup, listing/filtering/pagination of filings, and lookup by accession number.
- I opened Apple's SEC submissions JSON and inspected the filing metadata fields, including `form`, `filingDate`, `reportDate`, `accessionNumber`, and `primaryDocument`.
- I decided to use SEC EDGAR as the upstream data source and expose a separate API contract through my NestJS application.

## 2. Architecture and project setup

### Representative prompts

- “Can you tell me how that architecture is going to look like?”
- “Is DTO the best solution here?”

### AI assistance

ChatGPT suggested separating the application into three feature areas:

- **Companies:** an in-memory mapping of the six supported tickers to company names and CIKs.
- **SEC:** an integration service responsible for HTTP communication with SEC EDGAR.
- **Filings:** the API controller and business logic for transforming, filtering, sorting, paginating, and finding filings.


### My actions and decisions

- I chose NestJS with TypeScript, as required by the assignment.
- I created the application locally and generated the Companies, Filings, and SEC modules, controllers, and services using the Nest CLI.
- I kept the six supported companies in memory, as a database was not required.
- I chose a DTO for the filings query parameters rather than putting validation logic directly in the controller.

## 3. Implementation assistance

### Company lookup

**AI assistance:** ChatGPT proposed a `Company` interface, an in-memory list of the six supported companies, a ticker lookup method, and a controller route using `GET /companies/:ticker`.

**My verification:** I ran the application and manually checked the Apple lookup response. I also requested an unknown ticker and checked that the API returned `404 Not Found`.

### SEC EDGAR integration

**AI assistance:** ChatGPT proposed a `SecClientService` using Node.js's built-in `fetch()` to call the SEC Company Submissions endpoint, send a descriptive `User-Agent`, check the HTTP response, and type the JSON response.

**My actions:** I reviewed the suggested service and used Apple's submissions JSON to understand the response shape. I also considered the SEC CIK format and how accession numbers and primary document filenames are used to construct archive document links.

### Filing listing

**AI assistance:** ChatGPT suggested transforming EDGAR's parallel arrays into individual filing objects and keeping that mapping in the Filings layer rather than returning the raw SEC response to API consumers.

The proposed filing response contains:

- `formType`
- `filingDate`
- `reportDate`
- `accessionNumber`
- `documentUrl`

ChatGPT also suggested applying the form and date filters, sorting by filing date descending, and then applying `limit` and `offset` pagination.

**My actions:** I implemented and manually exercised the filing-list flow during development, inspected the returned SEC filing metadata, and used the results to check the response mapping and document URLs.

### Single filing lookup

**AI assistance:** ChatGPT proposed searching the supported companies' recent submissions for a matching accession number and returning the same normalized filing shape, or `404 Not Found` when no match is found.

**Implementation note:** This lookup approach searches recent submissions. Older filing history may require following the additional historical submission files supplied by SEC EDGAR. This limitation should be stated in the README if it remains in the submitted implementation.

## 4. Validation, debugging, and verification

I used ChatGPT to help interpret several concrete errors rather than applying fixes without understanding them. Examples included:

- Nest CLI installation and Node.js engine-version warnings.
- A TypeScript compiler configuration error involving `ignoreDeprecations` and the installed TypeScript version.
- Missing Jest global type names such as `describe`, `beforeEach`, `it`, and `expect` in VS Code.
- NestJS route registration and a runtime `Method not implemented` error from a generated service placeholder.
- Git remote configuration, SSH authentication, and merging the initial local and GitHub repository histories.

For the Jest type issue, I checked that `@types/jest` was installed in the active project, added the Jest and Node types to the TypeScript configuration, and restarted the TypeScript server. The editor errors then disappeared.

For the filings endpoint, I used Nest startup logs and the runtime stack trace to distinguish a route-registration problem from an unimplemented service method.

### Verification performed

During development, I used the following manual checks:

- `GET /companies/AAPL` — checked the returned company name, ticker, and CIK.
- `GET /companies/UNKNOWN` — checked the `404 Not Found` response.
- `GET /companies/AAPL/filings` — inspected filing metadata returned from SEC EDGAR during an earlier local iteration.
- `npm run build` — used to check TypeScript compilation after configuration and implementation changes.

**Before submission:** Re-run these checks against the final repository state, and add the final test results here. Do not describe a check as passing unless it has been run against the code being submitted.

## 5. Technical decisions and ownership

The following are the main decisions made during the work:

| Decision | Reason |
|---|---|
| Use TypeScript and NestJS | Explicit assignment requirement. |
| Separate Companies, Filings, and SEC responsibilities | Keeps company lookup, business logic, and upstream HTTP communication separate. |
| Keep the supported company list in memory | Only six companies are required and no database is necessary. |
| Use Node.js native `fetch()` | Avoids adding an HTTP client dependency for a small integration. |
| Normalize SEC data into our own filing shape | Prevents the upstream SEC response structure from becoming our public API contract. |
| Validate query parameters with a DTO | Keeps request validation clear and separate from filing business logic. |
| Sort before applying pagination | Ensures each page follows newest-first ordering. |

ChatGPT generated or suggested some code snippets and configuration changes. I reviewed those suggestions, applied them in the project, ran the application, inspected logs and responses, and asked follow-up questions when behavior or design choices were unclear. I am responsible for the final implementation and for being able to explain and verify the submitted code.

## 6. Limitations and possible next steps

The following are candidates for future work, not claims about features already implemented:

- Retrieve older filing history from the additional SEC submission-history files.
- Add automated unit tests for mapping, filtering, pagination, and accession-number lookup, plus end-to-end tests with a mocked SEC client.
- Improve upstream resilience with bounded retries and backoff where appropriate.
- Consider cache behavior and refresh strategy if caching is included in the final implementation.
- Add OpenAPI documentation and API versioning if the service were developed further for external customers.
- Consider cursor-based pagination if stable traversal while new filings arrive becomes a requirement.

---

## Final review before submission

- [ ] The prompts and descriptions in this log accurately represent the AI interactions used for the submitted version.
- [ ] Any unimplemented feature is described as future work, not as completed functionality.
- [ ] The final source code builds from a clean checkout.
- [ ] The documented endpoints have been tested against the final source code.
- [ ] The README accurately describes setup, available endpoints, and known limitations.
- [ ] No secrets, private keys, or personal credentials are included in the repository.
