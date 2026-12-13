import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "blood-markers-longevity-after-50";

export const metadata = articleMetadata(slug);

export default function BloodMarkersArticlePage() {
  return <ArticleScreen slug={slug} />;
}
