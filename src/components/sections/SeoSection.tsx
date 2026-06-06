import { Section, SectionHeader } from "@/components/layout/Section"
import { KEYWORD_CLUSTERS } from "@/lib/seo"

export function SeoSection() {
  return (
    <Section alt id="about">
      <SectionHeader
        title="Система автоматизации закупок и снабжения"
        subtitle="Платформа для автоматизации закупок на предприятии — от заявки до учёта в 1С"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {KEYWORD_CLUSTERS.map((block) => (
          <article
            key={block.heading}
            className="rounded-xl border border-border bg-background p-6"
          >
            <h3 className="text-lg font-semibold text-foreground">{block.heading}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {block.text}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}
