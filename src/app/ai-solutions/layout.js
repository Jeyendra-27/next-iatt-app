import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/ai-solutions",
  title: { absolute: "AI Projects: Medical Coding, Radiology & OCR | IAT Solutions" },
  description:
    "AI software IAT Solutions has built: LabFlow AI for lab reports, medical coding automation and a radiology app, using OCR, NLP and computer vision.",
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
