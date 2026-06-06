import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Section, SectionHeader } from "@/components/layout/Section"

const steps = [
  {
    title: "Знакомство и демо",
    desc: "Показываем, как заявка проходит путь от телефона до накладной в 1С. Разбираем ваши текущие процессы закупок и снабжения.",
  },
  {
    title: "Аудит и план",
    desc: "Оцениваем, как у вас устроены заявки, согласования и учёт. Предлагаем схему внедрения под вашу компанию — без обязательств.",
  },
  {
    title: "Пилот и внедрение",
    desc: "Запускаем на одном направлении или отделе, подключаем Битрикс24 и 1С, обучаем команду. Масштабируем после первых результатов.",
  },
]

export function StartSection() {
  return (
    <Section id="start">
      <SectionHeader
        title="Как начать работу"
        subtitle="Сначала разберём вашу задачу — формат и объём внедрения обсудим на созвоне"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <Card key={step.title}>
            <CardHeader>
              <p className="text-sm font-semibold text-primary">Шаг {index + 1}</p>
              <CardTitle>{step.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{step.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button asChild size="lg">
          <a href="#contacts">Обсудить ваш случай</a>
        </Button>
      </div>
    </Section>
  )
}
