import { Button } from "@/components/ui/button"
import { Section, SectionHeader } from "@/components/layout/Section"
import { CalculatorIcon, CalendarIcon } from "@/components/svg/illustrations"

export function CtaSection() {
  return (
    <Section id="cta" alt>
      <SectionHeader title="Увидеть, как заявка превращается в накладную за 5 минут" />
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button asChild size="lg" className="gap-2">
          <a href="#contacts">
            <CalendarIcon className="size-5" />
            Записаться на демо
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="gap-2">
          <a href="#contacts">
            <CalculatorIcon className="size-5" />
            Рассчитать экономию
          </a>
        </Button>
      </div>
    </Section>
  )
}
