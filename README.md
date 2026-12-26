# ElevoStack — *Innovate. Inspire. Grow.*

Custom software engineering studio website built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion (`motion/react`), engineered for Technical SEO and AI Search Optimization (AIO).

## Features
- **Interactive Motion & Responsive Layout:** Sculptural hero neural capabilities hub, 3-tier software architecture visualization, interactive service stage, blueprint previews, and sprint pipeline tracker tuned across mobile (`320px+`), tablet, and desktop.
- **Technical SEO & AIO:** Canonical metadata, Open Graph & Twitter cards, dynamic `sitemap.xml` & `robots.txt` (with AI crawler allowances), JSON-LD `@graph` (`Organization`, `WebSite`, `WebPage`, `ItemList`/`Service`, and `FAQPage` matching visible Q&As), plus machine-readable `/llms.txt`.
- **Lead Generation API:** Zod-validated project enquiry form in `src/app/api/contact/route.ts` with anti-spam honeypot/timing checks, rate limiting, Resend email integration, and CRM webhook forwarding.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Check

```bash
npx next typegen && npx tsc --noEmit && npm run lint && npm run build
```
