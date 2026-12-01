import { ArticlePageView, articleMetadata } from "@/components/article-page"
import { AYRSHARE_ALTERNATIVE } from "@/lib/articles/ayrshare-alternative"

export const metadata = articleMetadata(AYRSHARE_ALTERNATIVE)

export default function Page() {
  return <ArticlePageView article={AYRSHARE_ALTERNATIVE} />
}
