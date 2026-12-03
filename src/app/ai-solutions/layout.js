import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/ai-solutions",
  title: "AI Solutions",
  description:
    "Explore IAT Solutions' AI: OCR, NLP, computer vision, and more AI solutions built for logistics, healthcare, retail, and beyond.",
};

export const metadata = buildMetadata(PAGE);

export default function ServicesLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
