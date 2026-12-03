import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/web-ecommerce",
  title: { absolute: "Website & E-commerce Projects | IAT Solutions" },
  description:
    "Business websites and online stores built by IAT Solutions: fast, mobile-friendly sites and checkout flows that help businesses sell online.",
};

export const metadata = buildMetadata(PAGE);

export default function WebEcommerceLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
