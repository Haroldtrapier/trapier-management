// Temporary viewport for owner review. No arbitrary URLs or injected markup.
export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response(null, { status: 404 });
  const query = new URL(request.url).searchParams;
  const width = query.get('size') === 'tablet' ? 768 : query.get('size') === 'small' ? 320 : 390;
  return new Response(`<!doctype html><html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Trapier Management | Mobile preview</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#e9ebee;color:#08111f;font:15px system-ui}
nav{padding:10px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px}
a{padding:10px 14px;text-decoration:none;color:inherit;border-radius:6px}
a[aria-current=true]{background:#08111f;color:white}a:hover{text-decoration:underline}
iframe{display:block;border:0;box-shadow:0 10px 34px #08111f20;margin:auto;width:${width}px;max-width:100%;height:calc(100dvh - 76px);background:white}
</style></head><body><nav aria-label="Display size">
${([[320,'Small phone','small'],[390,'Phone','phone'],[768,'Tablet','tablet']] as const)
    .map(([w, label, size]) => `<a aria-current="${width === w}" href="?size=${size}">${label}</a>`).join('')}
<a href="/">Full website</a></nav>
<iframe title="Trapier Management preview" src="/"></iframe></body></html>`, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Security-Policy': "default-src 'none'; frame-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
    },
  });
}
