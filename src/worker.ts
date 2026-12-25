export interface PressEnv {
  SITE_ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: PressEnv): Promise<Response> {
    const url = new URL(request.url);
    const assetRes = await env.SITE_ASSETS.fetch(request);
    if (/\.(json|jsonld)$/i.test(url.pathname)) {
      const ct = (assetRes.headers.get('content-type') || '').toLowerCase();
      if (ct.includes('text/html')) {
        return new Response(JSON.stringify({ ok: false, error: 'Resource not found.' }), {
          status: 404,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
    }
    return assetRes;
  },
};
