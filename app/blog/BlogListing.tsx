import Link from "next/link"
import SiteContainer from "@/app/components/SiteContainer"
import { formatArticleDate, getListedArticles } from "@/app/lib/articles"
import { blogIntro } from "@/app/blog/blogIntro"

export default function BlogListing() {
  const articles = getListedArticles()

  return (
    <div>
      <section className="border-b border-[var(--color-line)]">
        <SiteContainer className="py-8 md:py-10">
          <h1 className="text-[2rem] font-semibold leading-tight tracking-tight md:text-[2.35rem]">Articles</h1>
          <p className="mt-3 max-w-[44rem] text-base leading-relaxed text-[var(--color-muted)]">{blogIntro}</p>
        </SiteContainer>
      </section>
      <section aria-labelledby="all-articles">
        <SiteContainer className="py-8 md:py-10">
          <h2 id="all-articles" className="text-[1.45rem] font-semibold tracking-tight md:text-[1.65rem]">
            All Articles
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug} className="min-w-0">
                <article className="flex h-full flex-col rounded-[6px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    {article.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
                    <Link href={`/blog/${article.slug}`} className="hover:text-[var(--color-accent)]">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {article.cardExcerpt ?? article.excerpt}
                  </p>
                  <p className="mt-3 text-xs text-[var(--color-muted)]">
                    {formatArticleDate(article.publishedAt)} · {article.readingTime}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </SiteContainer>
      </section>
    </div>
  )
}
