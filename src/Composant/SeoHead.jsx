import { SITE } from "../lib/business";

// Balises de référencement communes. React 19 les remonte dans le <head>.
export default function SeoHead({ title, description, path, image = "/globalreno.png", schemas = [] }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${SITE}${path}`} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE}${path}`} />
      <meta property="og:image" content={`${SITE}${image}`} />
      <meta property="og:site_name" content="Global Réno" />
      {schemas.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </>
  );
}
