export default function sitemap() {
  const baseUrl = "https://ahcinterior.com.au";
  return [{ url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
