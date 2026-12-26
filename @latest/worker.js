// Serves built assets with security headers.
// Cloudflare Workers static assets ignore _headers/_redirects files, so headers
// must be injected here. not_found_handling = "single-page-application" in
// wrangler.jsonc makes unknown routes serve index.html with a 200.
export const onRequest = (context, env) =>
  context.next().then((response) => {
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (response.headers.get('Content-Type')?.includes('text/html')) {
      // Allows the contact form's fetch to api.web3forms.com.
      response.headers.set(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'",
      );
    }
    return response;
  });
