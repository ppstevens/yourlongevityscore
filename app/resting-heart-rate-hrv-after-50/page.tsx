import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "resting-heart-rate-hrv-after-50";

export const metadata = articleMetadata(slug);

export default function RestingHeartRateArticlePage() {
  return <ArticleScreen slug={slug} />;
}
