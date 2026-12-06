import { site } from "@/content/site";
import { SITE_URL, contactEmail, real, whatsappNumber } from "@/lib/links";

/** ProfessionalService + Organization. Only confirmed facts go in; pending fields are left out. */
export function siteJsonLd() {
  const sameAs = [real(site.social.instagram), real(site.social.youtube)].filter(Boolean);
  const email = contactEmail();
  const wa = whatsappNumber();
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    ...(sameAs.length ? { sameAs } : {}),
  };
  const business = {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}/icon-512.png`,
    description: site.description,
    parentOrganization: { "@id": `${SITE_URL}/#org` },
    areaServed: site.areas.map((name) => ({ "@type": "City", name })),
    ...(email ? { email } : {}),
    ...(wa ? { telephone: `+${wa}` } : {}),
    knowsAbout: ["Brand strategy", "Brand identity", "Digital marketing", "Video production", "Photography"],
  };
  return { "@context": "https://schema.org", "@graph": [org, business] };
}
