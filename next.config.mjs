const headers = [
  ["X-Content-Type-Options","nosniff"], ["X-Frame-Options","DENY"], ["Referrer-Policy","strict-origin-when-cross-origin"],
  ["Permissions-Policy","camera=(), microphone=(), geolocation=()"], ["Strict-Transport-Security","max-age=31536000"],
  ["Content-Security-Policy","object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:"],
].map(([key, value]) => ({ key, value }));
export default { poweredByHeader: false, experimental: { serverActions: { bodySizeLimit: "4mb", allowedOrigins: ["aconnexion.org", "www.aconnexion.org"] } }, outputFileTracingIncludes: { "/gallery": ["./public/gallery/**"] }, headers: async () => [{ source: "/:path*", headers }] };
