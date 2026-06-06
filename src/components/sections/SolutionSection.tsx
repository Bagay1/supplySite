import { Section, SectionHeader } from "@/components/layout/Section"
import { SolutionHubSvg } from "@/components/svg/illustrations"

const features = [
  { title: "Мобильное приложение", desc: "Заявки с телефона в поле" },
  { title: "ИИ-агент", desc: "Разбор счетов за 1 минуту" },
  { title: "Реестр платежей", desc: "Платежи на сегодня — в один клик" },
  { title: "Привязка к 1С", desc: "Автоприход без двойного ввода" },
  { title: "План-факт", desc: "Контроль бюджета по заказу" },
  { title: "Автоприход", desc: "Накладная создаётся сама" },
]

export function SolutionSection() {
  return (
    <Section id="solution">
      <SectionHeader
        title="Система автоматизации закупок и снабжения"
        subtitle="Платформа для автоматизации процесса закупок — от заявки до накладной в 1С"
      />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <SolutionHubSvg className="mx-auto" />
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border border-border bg-secondary p-4"
            >
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
