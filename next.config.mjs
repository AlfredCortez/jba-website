/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build plain HTML files into /out, so any free static host can serve the site.
  // Remove this line when you add features that need a server (logins, payments).
  output: "export",
  // /faq becomes /faq/index.html, which works on every host.
  trailingSlash: true,
  // Next's automatic image resizing needs a server, so it is off for now.
  images: { unoptimized: true },
};

export default nextConfig;
