import { Section, SectionHeader } from "@/components/layout/Section"
import { SmallIcon } from "@/components/svg/illustrations"

const columns = [
  {
    title: "Мобильность",
    items: [
      { icon: "phone", text: "Моб. приложение" },
      { icon: "chart", text: "Трекинг заявок" },
      { icon: "check", text: "Автоопределение автора" },
    ],
  },
  {
    title: "Автоматизация",
    items: [
      { icon: "doc", text: "Смарт-процесс" },
      { icon: "brain", text: "ИИ-агент" },
      { icon: "doc", text: "Автосоздание поставщиков" },
    ],
  },
  {
    title: "Контроль",
    items: [
      { icon: "check", text: "Согласование" },
      { icon: "wallet", text: "Реестр платежей" },
      { icon: "chart", text: "План-факт" },
      { icon: "doc", text: "Интеграция 1С" },
    ],
  },
]

export function FeaturesSection() {
  return (
    <Section id="features" alt>
      <SectionHeader
        title="Инструменты автоматизации закупок из коробки"
        subtitle="Программа автоматизации закупок для отдела закупок и снабжения"
      />
      <div className="grid gap-8 md:grid-cols-3">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-4 text-lg font-semibold text-primary">{col.title}</h3>
            <ul className="space-y-4">
              {col.items.map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <SmallIcon type={item.icon} className="size-8" />
                  <span className="text-foreground">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
