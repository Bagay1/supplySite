import { Section, SectionHeader } from "@/components/layout/Section"
import { AnalyticsTableSvg } from "@/components/svg/illustrations"

export function AnalyticsSection() {
  return (
    <Section>
      <SectionHeader
        title="История закупок для управления закупками"
        subtitle="Автоматизация планирования закупок: быстрые сметы на основе прошлых закупок"
      />
      <AnalyticsTableSvg className="mx-auto" />
    </Section>
  )
}
