import { Badge } from "@/components/ui/badge"
import { Section, SectionHeader } from "@/components/layout/Section"
import {
  AiInvoiceSvg,
  ApprovalSvg,
  BitrixCardSvg,
  OneCSyncSvg,
  PaymentRegistrySvg,
  PhoneFormSvg,
  PhoneProgressSvg,
} from "@/components/svg/illustrations"

const stepSections = [
  {
    id: "step-1",
    badge: "Шаг 1",
    title: "Автор создаёт заявку с телефона",
    text: "Сотрудник на объекте открывает мобильное приложение, заполняет форму «Что закупить», указывает количество, срок и привязку к заказу 1С — и отправляет заявку за 30 секунд.",
    Svg: PhoneFormSvg,
    alt: false,
  },
  {
    id: "step-2",
    badge: "Шаг 2–3",
    title: "Снабженец получает карточку и загружает счёт",
    text: "В Битрикс24 автоматически создаётся карточка заявки. Снабженец видит все поля, выбирает поставщика и загружает PDF-счёт одной кнопкой.",
    Svg: BitrixCardSvg,
    alt: true,
  },
  {
    id: "step-4",
    badge: "Шаг 4 — ключевой",
    title: "ИИ-агент: 1 минута вместо 15",
    text: "ИИ распознаёт таблицу из PDF, извлекает товары, цены и количество. Снабженец только проверяет результат — не вводит данные вручную.",
    highlight: "14 минут экономии",
    Svg: AiInvoiceSvg,
    alt: false,
  },
  {
    id: "step-5",
    badge: "Шаг 5",
    title: "Согласование и разбивка платежа",
    text: "Руководитель видит заявку, задаёт процент предоплаты или постоплаты, выбирает даты и нажимает «Согласовать» — без звонков и переписки.",
    Svg: ApprovalSvg,
    alt: true,
  },
  {
    id: "step-6",
    badge: "Шаг 6",
    title: "Финансист видит только платежи на сегодня",
    text: "Реестр платежей показывает, кому и сколько платить сегодня. Оплаченные суммы и остатки обновляются автоматически.",
    Svg: PaymentRegistrySvg,
    alt: false,
  },
  {
    id: "step-7",
    badge: "Шаг 7",
    title: "Автор больше не спрашивает «как там моя заявка?»",
    text: "Автор заявки видит прогресс в мобильном приложении: создана → у снабженца → ИИ → согласование → платёж → оплачено.",
    Svg: PhoneProgressSvg,
    alt: true,
  },
  {
    id: "step-8",
    badge: "Шаг 8",
    title: "Автоматическая приходная накладная в 1С",
    text: "После оплаты система сама создаёт приходную накладную в 1С. Никакого двойного ввода — данные уже проверены на каждом этапе.",
    Svg: OneCSyncSvg,
    alt: false,
  },
]

export function StepsSection() {
  return (
    <>
      {stepSections.map((step) => (
        <Section key={step.id} id={step.id} alt={step.alt}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className={step.alt ? "lg:order-2" : ""}>
              <Badge className="mb-4">{step.badge}</Badge>
              <SectionHeader title={step.title} className="mb-6 text-left" />
              {step.highlight && (
                <p className="mb-4 text-4xl font-extrabold text-primary">
                  {step.highlight}
                </p>
              )}
              <p className="text-lg text-muted-foreground">{step.text}</p>
            </div>
            <step.Svg className={step.alt ? "lg:order-1" : ""} />
          </div>
        </Section>
      ))}
    </>
  )
}
