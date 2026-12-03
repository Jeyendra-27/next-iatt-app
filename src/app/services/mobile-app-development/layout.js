import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/mobile-app-development",
  title: { absolute: "Mobile App Development Company in Chennai | IAT Solutions" },
  description:
    "Mobile app development in Chennai: iOS, Android and cross-platform apps (Flutter, React Native), designed, built and launched end to end, for clients worldwide.",
};

export const metadata = buildMetadata(PAGE);

export default function MobileAppDevelopmentLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
