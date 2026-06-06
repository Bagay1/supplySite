import { Button } from "@/components/ui/button"
import { SITE_NAME } from "@/lib/site"

const navItems = [
  { label: "Решение", href: "#solution" },
  { label: "О системе", href: "#about" },
  { label: "Процесс", href: "#process" },
  { label: "Вопросы", href: "#faq" },
  { label: "Как начать", href: "#start" },
  { label: "Контакты", href: "#contacts" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="max-w-[10rem] text-sm font-bold leading-tight text-primary sm:max-w-none sm:text-base md:text-lg"
        >
          {SITE_NAME}
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm" className="shrink-0">
          <a href="#contacts">Записаться на демо</a>
        </Button>
      </div>
    </header>
  )
}
