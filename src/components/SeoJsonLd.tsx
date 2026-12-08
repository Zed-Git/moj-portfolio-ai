import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_URL } from "@/config/site";

const SAME_AS = [
  "https://www.linkedin.com/in/zdravko-mijailovic-md-phd-rdcs-facc-41432975",
  "https://x.com/mdzdravko",
];

export function SeoJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dr. Zdravko Mijailović",
    honorificPrefix: "Prof. Dr",
    jobTitle: "Cardiologist",
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    email: CONTACT_EMAIL,
    sameAs: SAME_AS,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}