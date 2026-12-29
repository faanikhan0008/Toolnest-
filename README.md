# ToolNest — Phase 1 Starter

A Next.js + TypeScript + Tailwind starter for a global online tools platform. This delivery establishes the homepage, responsive design system, tool catalogue, search/filter interactions, basic SEO metadata, robots.txt and sitemap generation.

## Important project status
This is **Phase 1: architecture and homepage foundation**. It is not yet the complete 20-tool production application. Tool cards currently route to planned tool URLs; do not advertise those routes as working until each tool is implemented and tested.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this project.
3. In the project folder run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

Production build:
```bash
npm run build
npm run start
```

## Before deployment
- Replace `https://www.example.com` in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts` with your final HTTPS domain.
- Add a real favicon, brand assets and social preview image.
- Configure hosting environment variables and database before enabling user accounts or admin features.
- Add and test each tool before making its page indexable.
- Publish genuine Privacy, Terms, Cookie, Disclaimer, About and Contact pages reviewed for your business and jurisdiction.
- Connect Google Search Console and submit `/sitemap.xml`.
- Add GA4 only after configuring a compliant consent experience for applicable regions.

## Proposed production architecture
- `app/`: public pages, tool routes, legal pages, blog, admin area and API routes.
- `components/`: shared header, footer, cards, upload/dropzone, tool controls and accessible UI.
- `lib/`: tool registry, validation, auth helpers, database client, SEO helpers and rate limiting.
- `prisma/`: PostgreSQL schema and migrations (to be added with the account/admin phase).
- `workers/`: optional asynchronous file processing for expensive conversions.
- `storage/`: private temporary object storage; never expose raw uploads publicly.

## Tool implementation plan
### Browser-first (no paid API inherently required)
Word Counter, QR Code Generator, JPG↔PNG, Image Compressor, Image Resizer, Text to PDF, Age Calculator, Percentage Calculator, JSON Formatter, Password Generator, PDF Merger and PDF Splitter.
Suitable libraries include `pdf-lib`, `pdfjs-dist`, `jszip`, `qrcode`, and browser Canvas APIs. Add libraries in the implementation phase and test real input/output files.

### Backend or specialist engine/API likely required
PDF to Word, OCR for broad language/document support, Background Remover and AI Image Enhancer. Evaluate self-hosted engines versus paid providers. Keep API keys server-side, document per-use costs, apply quotas and rate limits, and never promise unlimited free processing without a cost model.

## Security and privacy requirements
- Validate MIME type, file signature, file size and page/pixel limits.
- Generate random server-side filenames; never trust user-provided paths.
- Keep temporary uploads private and delete them automatically after processing.
- Use HTTPS, CSRF protection where applicable, secure HttpOnly cookies, password hashing, role-based admin authorization and audit logs.
- Rate-limit upload and API endpoints; scan files where appropriate.
- Avoid logging document contents or personal information.
- Add retention/deletion details to the Privacy Policy.

## SEO launch checklist
- Unique, useful title, meta description, H1 and original instructions for every finished tool.
- Canonical URL, Open Graph metadata, breadcrumb navigation and relevant structured data.
- XML sitemap contains only canonical, useful, indexable pages; exclude unfinished or thin pages.
- Robots.txt must not block CSS/JS or useful public content.
- Add descriptive alt text and internal links between genuinely related tools.
- Validate structured data; do not add ratings/reviews unless real and eligible.
- Check mobile usability, accessibility, Core Web Vitals and server response time.
- Search Console: verify domain property, submit sitemap, inspect important URLs and monitor indexing.
- Earn relevant editorial links and publish genuinely helpful guides; rankings are not guaranteed.

## Required production tests
- Unit tests for conversion logic and validation.
- Integration tests for upload, processing, download and cleanup.
- Security tests for oversized, malformed and malicious files.
- Browser tests on current Chrome, Safari, Firefox and Edge; mobile viewport tests.
- Accessibility checks for keyboard use, labels, contrast and screen readers.
- Performance checks on real deployed pages.
