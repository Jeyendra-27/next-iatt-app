import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";
import ServicesPage from "./services-page";

// Metadata lives here, not in a services/layout.js, because a layout would also
// wrap the six /services/* pages.
const PAGE = {
  path: "/services",
  title: "Services",
  description:
    "Custom software development services from IAT Solutions: web applications, mobile apps, AI solutions, and e-commerce builds tailored to your business.",
};

export const metadata = buildMetadata(PAGE);

export default function Page() {
  return (
    <>
      <PageJsonLd {...PAGE} />
      <ServicesPage />
    </>
  );
}
