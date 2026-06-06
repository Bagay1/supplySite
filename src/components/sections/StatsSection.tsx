import { Section, SectionHeader } from "@/components/layout/Section"

const stats = [
  { value: "14 мин", label: "экономии на счёте" },
  { value: "0", label: "потерянных заявок" },
  { value: "15 мин", label: "на смету вместо 2 дней" },
  { value: "0", label: "двойного ввода в 1С" },
]

export function StatsSection() {
  return (
    <Section alt>
      <SectionHeader title="Результаты внедрения" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-background p-6 text-center"
          >
            <p className="text-4xl font-extrabold text-primary md:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
