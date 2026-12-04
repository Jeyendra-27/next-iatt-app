import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";

const PAGE = {
  path: "/services/custom-web-applications",
  title: { absolute: "Custom Web Application Development in Chennai | IAT Solutions" },
  description:
    "Custom web application development in Chennai: dashboards, portals and internal tools built around your workflows with React and Node.js, for clients worldwide.",
};

export const metadata = buildMetadata(PAGE);

export default function WebAppsLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
      <Footer />
    </>
  );
}
