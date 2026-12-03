import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/web-ecommerce",
  title: "Web & E-commerce",
  description:
    "Web and e-commerce development from IAT Solutions: fast, scalable online stores, checkout flows, and business websites built to convert.",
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
