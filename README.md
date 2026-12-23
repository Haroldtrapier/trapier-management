# Trapier Management website

Next.js App Router, React and Tailwind CSS. Use Node 24 with npm. Run `npm ci`, `npm run build`, `npm run lint` and `npm test`. The tests inspect the build, including the navigation, canonical URLs, headshot and capability statement. For local development use `npm run dev`.

## Site

The home and About pages use the same founder portrait. The Federal buyers page links directly to the PDF in public/. Review it whenever company credentials change. The AI maturity model, eight-question readiness assessment, ROI calculator, contracting services and product pages are available independently. The assessment and calculator work without submitting personal details.

## Configuration

Keep secrets in the deployment environment. Never commit local environment files. Redeploy after changing environment variables. The public URL defaults to the existing domain in lib/site.ts. Set NEXT_PUBLIC_SITE_URL to the verified HTTPS origin if the launch domain changes. Google Analytics runs only on Vercel production with NEXT_PUBLIC_GA_MEASUREMENT_ID configured.

With Gmail credentials or an HTTPS lead webhook, /api/contact and /api/assessment require at least one delivery provider to accept a submission. The recipient is fixed to the published company inbox in lib/site.ts. Logs exclude submission content. With no provider, the forms prepare a draft locally for the visitor to send. Delivery failures preserve the fields and offer draft and copy options. Test with an authorized internal recipient and confirm receipt before advertising automatic delivery.

Morgan uses the built-in site guide when no AI service is configured or a request fails. To enable generated replies, configure ANTHROPIC_API_KEY and the approved MORGAN_MODEL in the target environment. Keep real visitor data out of tests.

## Preview and release

Use a non-production Git branch for Vercel previews. The preview-only /review page shows phone and tablet widths. Visit /about, /federal, the PDF, /ai-maturity-assessment, /roi-calculator and /contact. Confirm legal copy, production integrations and domain with the owner before release. A preview does not authorize merging, domain changes or promotion.
