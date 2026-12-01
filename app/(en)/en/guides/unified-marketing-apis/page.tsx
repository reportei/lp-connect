import { ArticlePageView, articleMetadata } from "@/components/article-page"
import { UNIFIED_APIS_GUIDE } from "@/lib/articles/unified-marketing-apis"

export const metadata = articleMetadata(UNIFIED_APIS_GUIDE)

export default function Page() {
  return <ArticlePageView article={UNIFIED_APIS_GUIDE} />
}
