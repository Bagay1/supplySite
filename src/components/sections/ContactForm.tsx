import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CONTACTS } from "@/lib/site"
import { useState, type FormEvent } from "react"

export function ContactForm() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const subject = encodeURIComponent("Заявка с сайта — автоматизация снабжения")
    const body = encodeURIComponent(
      `Имя: ${name}\nТелефон: ${phone}\n\n${message}`
    )

    window.location.href = `${CONTACTS.emailHref}?subject=${subject}&body=${body}`
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-4 rounded-xl border border-border bg-background p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Имя</Label>
        <Input
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как к вам обращаться"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Телефон</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+7 (___) ___-__-__"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Сообщение</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Расскажите о задаче или запишитесь на демо"
        />
      </div>
      <Button type="submit" className="w-full">
        Отправить заявку
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Откроется почтовый клиент с заполненным письмом на {CONTACTS.email}. Бэкенд
        не требуется — когда определитесь с приёмом заявок, подключим сервис форм.
      </p>
    </form>
  )
}
