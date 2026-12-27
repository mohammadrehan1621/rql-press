export interface PressEnv {
  SITE_ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: PressEnv): Promise<Response> {
    const url = new URL(request.url);
    // Prevent SPA HTML fallback on nonexistent /api/* paths (do not invent artificial /api/health)
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ ok: false, code: 'not_found', error: 'API endpoint not found.' }), {
        status: 404,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
          'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
      });
    }
    const assetRes = await env.SITE_ASSETS.fetch(request);
    if (/\.(json|jsonld)$/i.test(url.pathname)) {
      const ct = (assetRes.headers.get('content-type') || '').toLowerCase();
      if (ct.includes('text/html')) {
        return new Response(JSON.stringify({ ok: false, error: 'Resource not found.' }), {
          status: 404,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
          },
        });
      }
    }
    return assetRes;
  },
};
