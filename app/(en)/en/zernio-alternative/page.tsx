import { ArticlePageView, articleMetadata } from "@/components/article-page"
import { ZERNIO_ALTERNATIVE } from "@/lib/articles/zernio-alternative"

export const metadata = articleMetadata(ZERNIO_ALTERNATIVE)

export default function Page() {
  return <ArticlePageView article={ZERNIO_ALTERNATIVE} />
}
