import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/ai-ml-solutions",
  title: { absolute: "AI & Machine Learning Development in Chennai | IAT Solutions" },
  description:
    "AI and machine learning development in Chennai. IAT Solutions builds document automation, computer vision, NLP, and predictive models with Python, PyTorch, and TensorFlow.",
};

export const metadata = buildMetadata(PAGE);

export default function AiMlLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
