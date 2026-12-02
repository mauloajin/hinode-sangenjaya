export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://hinode-sangenjaya.vercel.app/sitemap.xml",
    host: "https://hinode-sangenjaya.vercel.app"
  };
}
