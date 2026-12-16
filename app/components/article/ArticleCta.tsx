import ButtonLink from "@/app/components/ButtonLink"

export default function ArticleCta({
  heading = "Need a site documented?",
  body = "SterFlies can help determine which capture method and deliverables fit the documentation objective.",
  href = "/contact",
  action = "Discuss a Project",
  secondaryHref,
  secondaryAction,
}: {
  heading?: string
  body?: string
  href?: string
  action?: string
  secondaryHref?: string
  secondaryAction?: string
}) {
  return (
    <section className="mt-14 border-t border-[var(--color-line)] pt-8">
      <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
      <p className="mt-3 max-w-[40rem] text-base leading-relaxed text-[var(--color-muted)]">
        {body}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ButtonLink href={href}>{action}</ButtonLink>
        {secondaryHref && secondaryAction ? (
          <ButtonLink href={secondaryHref} variant="secondary">
            {secondaryAction}
          </ButtonLink>
        ) : null}
      </div>
    </section>
  )
}
