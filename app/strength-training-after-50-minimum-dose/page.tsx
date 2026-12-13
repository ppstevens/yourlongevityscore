import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "strength-training-after-50-minimum-dose";

export const metadata = articleMetadata(slug);

export default function StrengthTrainingArticlePage() {
  return <ArticleScreen slug={slug} />;
}
