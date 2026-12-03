import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/custom-web-applications",
  title: { absolute: "Custom Web Application Development in Chennai | IAT Solutions" },
  description:
    "Custom web application development in Chennai. IAT Solutions builds dashboards, portals, and internal tools tailored to your workflows with React, Node.js, and modern stacks.",
};

export const metadata = buildMetadata(PAGE);

export default function WebAppsLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
