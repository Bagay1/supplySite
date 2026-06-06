import { Section, SectionHeader } from "@/components/layout/Section"
import { ProcessStepsSvg } from "@/components/svg/illustrations"

const steps = [
  "Заявка с телефона",
  "Карточка в Б24",
  "Загрузка счёта",
  "ИИ-обработка",
  "Согласование",
  "Реестр платежей",
  "Статус автору",
  "Накладная в 1С",
]

export function ProcessSection() {
  return (
    <Section id="process" alt>
      <SectionHeader
        title="Автоматизация процесса закупок: 8 шагов от заявки до накладной"
      />
      <ProcessStepsSvg className="mb-8" />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {i + 1}
            </span>
            <span className="text-sm font-medium">{step}</span>
          </li>
        ))}
      </ol>
    </Section>
  )
}
