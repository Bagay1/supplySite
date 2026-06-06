import { Section, SectionHeader } from "@/components/layout/Section"
import { IconX } from "@/components/svg/illustrations"

const pains = [
  "Заявки на закупку теряются в мессенджерах и Excel",
  "Нет единого управления закупками в отделе снабжения",
  "Счета обрабатываются вручную — автоматизация учёта закупок отсутствует",
  "Руководитель не видит статус закупок и процесс снабжения",
  "Финансист не знает, какие платежи провести сегодня",
  "Двойной ввод при автоматизации закупок в 1С",
]

export function PainSection() {
  return (
    <Section alt>
      <SectionHeader title="Это знакомо вашему бизнесу?" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
        {pains.map((pain) => (
          <li
            key={pain}
            className="flex items-start gap-3 rounded-lg border border-border bg-background p-4"
          >
            <IconX />
            <span className="text-base text-foreground">{pain}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
