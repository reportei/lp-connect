import { ArticlePageView, articleMetadata } from "@/components/article-page"
import { COMPOSIO_ALTERNATIVE } from "@/lib/articles/composio-alternative"

export const metadata = articleMetadata(COMPOSIO_ALTERNATIVE)

export default function Page() {
  return <ArticlePageView article={COMPOSIO_ALTERNATIVE} />
}
