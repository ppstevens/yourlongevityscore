import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "zone-2-cardio-explained";

export const metadata = articleMetadata(slug);

export default function Zone2CardioArticlePage() {
  return <ArticleScreen slug={slug} />;
}
