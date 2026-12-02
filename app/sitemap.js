export const dynamic = "force-static";
export default function sitemap() {
  return [
    {
      url: "https://hinode-sangenjaya.vercel.app/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
