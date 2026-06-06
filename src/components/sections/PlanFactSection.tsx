import { Section, SectionHeader } from "@/components/layout/Section"
import { PlanFactSvg } from "@/components/svg/illustrations"

export function PlanFactSection() {
  return (
    <Section alt>
      <SectionHeader title="План-факт без Excel" />
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-8 rounded-lg border border-border bg-background p-4 text-lg font-medium">
          Заказ №777 | План: 500 000 ₽ | Факт: 320 000 ₽ | Остаток: 180 000 ₽
        </p>
        <PlanFactSvg />
      </div>
    </Section>
  )
}
