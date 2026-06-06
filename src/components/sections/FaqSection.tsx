import { Section, SectionHeader } from "@/components/layout/Section"
import { FAQ_ITEMS } from "@/lib/seo"

export function FaqSection() {
  return (
    <Section id="faq">
      <SectionHeader
        title="Частые вопросы об автоматизации закупок"
        subtitle="Ответы для отдела закупок, снабжения и руководства"
      />
      <dl className="mx-auto max-w-3xl space-y-6">
        {FAQ_ITEMS.map((item) => (
          <div
            key={item.question}
            className="rounded-xl border border-border bg-secondary p-6"
          >
            <dt className="text-base font-semibold text-foreground">{item.question}</dt>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
