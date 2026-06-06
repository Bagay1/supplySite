import { CONTACTS, DEVELOPER, SITE_NAME } from "@/lib/site"

export function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-secondary px-6 py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-semibold text-foreground">{SITE_NAME}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                © {new Date().getFullYear()} {SITE_NAME}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="mb-2 font-medium text-foreground">Разработка</p>
              <ul className="space-y-1">
                <li>
                  <a
                    href={DEVELOPER.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {DEVELOPER.siteLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={DEVELOPER.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {DEVELOPER.vkLabel}
                  </a>
                </li>
              </ul>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="mb-2 font-medium text-foreground">Связаться</p>
              <ul className="space-y-1">
                <li>
                  <a href={CONTACTS.phoneHref} className="transition-colors hover:text-primary">
                    {CONTACTS.phone}
                  </a>
                </li>
                <li>
                  <a href={CONTACTS.emailHref} className="transition-colors hover:text-primary">
                    {CONTACTS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
