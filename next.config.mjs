const production = process.env.NODE_ENV === "production";

export default {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    const headers = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    if (production)
      headers.push({
        key: "Content-Security-Policy",
        value:
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
      });
    // Next serves its development manifests as JSON. Let its dev server set those headers.
    const source = production ? "/:path*" : "/((?!_next/static/development/).*)";
    return [{ source, headers }];
  },
};
