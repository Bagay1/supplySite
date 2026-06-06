import { Section, SectionHeader } from "@/components/layout/Section"
import { ContactForm } from "@/components/sections/ContactForm"
import { CONTACTS } from "@/lib/site"
import { Mail, Phone } from "lucide-react"

const contacts = [
  { icon: Phone, label: CONTACTS.phone, href: CONTACTS.phoneHref },
  { icon: Mail, label: CONTACTS.email, href: CONTACTS.emailHref },
]

export function ContactsSection() {
  return (
    <Section id="contacts">
      <SectionHeader title="Спасибо за внимание" subtitle="Оставьте заявку или свяжитесь напрямую" />
      <ul className="mx-auto mb-10 flex max-w-xl flex-col gap-4">
        {contacts.map(({ icon: Icon, label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:border-primary hover:bg-accent"
            >
              <Icon className="size-5 text-primary" />
              <span className="font-medium">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <ContactForm />
    </Section>
  )
}
