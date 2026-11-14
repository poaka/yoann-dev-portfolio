export function buildStructuredData({ page, siteUrl, personalInfo, projectsData }) {
  if (page.noindex) return null;

  const personId = `${siteUrl}/#person`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: personalInfo.name,
    jobTitle: "Développeur web et mobile",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    sameAs: [personalInfo.github, personalInfo.linkedin].filter(Boolean),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: personalInfo.brand,
    inLanguage: "fr",
    publisher: { "@id": personId },
  };
  const graph = [person, website];
  const project = page.path.startsWith("/projects/")
    ? projectsData.find((item) => page.path === `/projects/${item.id}`)
    : null;

  if (project) {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${siteUrl}${page.path}#project`,
      name: project.title,
      description: project.description.fr,
      url: `${siteUrl}${page.path}`,
      creator: { "@id": personId },
      inLanguage: "fr",
      ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
      ...(project.technologies?.length ? { keywords: project.technologies.join(", ") } : {}),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
