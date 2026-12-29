import { siteConfig } from "../config/site";

// Facts about Gabe and the site in the schema.org format search engines read.
// Everything here should also be visible somewhere on the site.
export type Schema = Record<string, unknown>;

export const absolute = (path: string) => new URL(path, siteConfig.url).href;

const personId = absolute("/#person");
const websiteId = absolute("/#website");
export const person = { "@id": personId };

export const personSchema = (image: string): Schema => ({
  "@type": "Person",
  "@id": personId,
  name: siteConfig.name,
  givenName: "Gabriel",
  familyName: "Dorosh",
  url: absolute("/"),
  image: absolute(image),
  description: siteConfig.description,
  address: { "@type": "PostalAddress", addressLocality: "Maidenhead", addressCountry: "GB" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Reading" },
  worksFor: { "@type": "Organization", name: "Wireless Logic" },
  knowsAbout: ["Software development", "Python", "TypeScript", "Machine learning", "Full-stack web development"],
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.github,
    siteConfig.social.x,
    siteConfig.social.instagram,
  ],
});

export const websiteSchema: Schema = {
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  url: absolute("/"),
  inLanguage: "en-GB",
  publisher: person,
};

export const pageSchema = (type: string, path: string, extra: Schema = {}): Schema => ({
  "@type": type,
  "@id": `${absolute(path)}#page`,
  url: absolute(path),
  inLanguage: "en-GB",
  isPartOf: { "@id": websiteId },
  ...extra,
});

/** The page's place in the site, starting below Home. */
export const breadcrumbSchema = (trail: Array<[name: string, path: string]>): Schema => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as const, ...trail].map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absolute(path),
  })),
});
