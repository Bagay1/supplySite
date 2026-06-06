import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/Section"
import { HeroFlowSvg } from "@/components/svg/illustrations"
import { SITE_TAGLINE } from "@/lib/site"

export function HeroSection() {
  return (
    <Section id="hero" className="pt-20 md:pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            Автоматизация закупок и снабжения
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Система автоматизации закупок и снабжения для предприятия
          </h1>
          <p className="mt-6 text-xl text-muted-foreground">{SITE_TAGLINE}</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Платформа для автоматизации закупок: заявка на закупку с телефона,
            управление закупками, автоматизация отдела снабжения и учёт в 1С —
            без Excel и двойного ввода.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <a href="#process">Смотреть демо</a>
            </Button>
          </div>
        </div>
        <HeroFlowSvg />
      </div>
    </Section>
  )
}
