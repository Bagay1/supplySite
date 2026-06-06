import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Section, SectionHeader } from "@/components/layout/Section"
import { SmallIcon } from "@/components/svg/illustrations"

const roles = [
  {
    role: "Автор заявки",
    benefit: "Создаёт заявку с телефона за 30 секунд и видит статус без звонков",
    icons: ["phone", "chart"],
  },
  {
    role: "Снабженец",
    benefit: "ИИ обрабатывает счета — экономия 14 минут на каждом документе",
    icons: ["brain", "doc"],
  },
  {
    role: "Руководитель",
    benefit: "Согласует и контролирует бюджет в одном окне, без Excel",
    icons: ["chart", "check"],
  },
  {
    role: "Финансист",
    benefit: "Видит реестр платежей на сегодня — ничего не пропустит",
    icons: ["wallet", "doc"],
  },
]

export function RolesSection() {
  return (
    <Section>
      <SectionHeader title="Кому и зачем это нужно" />
      <div className="grid gap-6 sm:grid-cols-2">
        {roles.map((r) => (
          <Card key={r.role}>
            <CardHeader>
              <div className="mb-2 flex gap-2">
                {r.icons.map((icon) => (
                  <SmallIcon key={icon} type={icon} className="size-8" />
                ))}
              </div>
              <CardTitle>{r.role}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{r.benefit}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
