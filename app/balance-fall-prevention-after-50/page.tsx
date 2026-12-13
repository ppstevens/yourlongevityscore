import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "balance-fall-prevention-after-50";

export const metadata = articleMetadata(slug);

export default function BalanceArticlePage() {
  return <ArticleScreen slug={slug} />;
}
