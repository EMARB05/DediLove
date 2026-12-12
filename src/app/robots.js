export default function robots() {
  const baseUrl = "https://dedilovee.netlify.app/";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/perfil", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}