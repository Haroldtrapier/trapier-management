# Trapier Management website

Next.js App Router, React and Tailwind CSS. Use Node 24 with npm. Run `npm ci`, `npm run build`, `npm run lint` and `npm test`. The tests inspect the build, including the navigation, canonical URLs, headshot and capability statement. For local development use `npm run dev`.

## Site

The corporate website uses https://trapiermanagement.com and the contact inbox is info@trapiermanagement.com. The app redirects trapiermanagement.org and the www versions of both domains to the primary address, preserving paths and query parameters. The existing short domain trapmanagement.org is separate and unchanged.

The preview build does not switch public traffic. After launch approval, verify the production deployment first, then point the .com web records to Vercel and confirm HTTPS before switching .org. Preserve the current nameservers, mail routes and email authentication records. Test a deep link on each alias and verify it lands on the same page at the primary address.

The About page includes the founder portrait. The Federal buyers page links directly to the PDF in public/. Review it whenever company credentials change. The AI maturity model, eight-question readiness assessment, ROI calculator, contracting services and product pages are available independently. The assessment and calculator work without submitting personal details.

## Configuration

Keep secrets in the deployment environment. Never commit local environment files. Redeploy after changing environment variables. The public URL defaults to the existing domain in lib/site.ts. Set NEXT_PUBLIC_SITE_URL to the verified HTTPS origin if the launch domain changes. Google Analytics runs only on Vercel production with NEXT_PUBLIC_GA_MEASUREMENT_ID configured.

### Form delivery

Both forms use the same delivery mode. Open the Web3Forms dashboard and confirm a dedicated Trapier Management form lists only info@trapiermanagement.com for notifications. Check its storage retention and leave external integrations and automatic replies off. Set WEB3FORMS_FORM_ID to this form’s public UUID on the preview branch and redeploy. Never supply a private key, login code or password in this field. Web3Forms chooses the destination from the form ID.

With this ID configured, /api/contact and /api/assessment validate the input, calculate the assessment score and prepare a payload. The browser sends that payload directly to Web3Forms. Only a positive provider response counts as an accepted submission. This mode skips SMTP and the optional CRM webhook. Without an ID, Gmail SMTP remains available and the optional HTTPS lead webhook runs only after Gmail accepts mail for the published company inbox. A failed webhook never prompts a duplicate submission. Invalid configuration or a failed send leaves the visitor a draft or copy option.

Before release, use different test references on /contact and /ai-maturity-assessment. Confirm two matching messages in the company inbox, including the score and eight answers on the assessment. Provider acceptance alone cannot establish receipt. Keep tests separate from real inquiries and never include protected information.

Morgan uses the built-in site guide when no AI service is configured or a request fails. To enable generated replies, configure ANTHROPIC_API_KEY and the approved MORGAN_MODEL in the target environment. Keep real visitor data out of tests.

## Preview and release

Use a non-production Git branch for Vercel previews. The preview-only /review page shows phone and tablet widths. Visit /about, /federal, the PDF, /ai-maturity-assessment, /roi-calculator and /contact. Confirm legal copy, production integrations and domain with the owner before release. A preview does not authorize merging, domain changes or promotion.
