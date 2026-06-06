import { cn } from "@/lib/utils"

type SvgProps = React.SVGProps<SVGSVGElement>

export function HeroFlowSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={cn("h-auto w-full max-w-2xl", className)} aria-hidden>
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3b82f6" />
        </marker>
      </defs>
      {[
        { x: 20, icon: "M30 25h20v30H30z M35 30h10v4H35z" },
        { x: 90, icon: "M100 28h20v24H100z M104 34h12v2h-12z M104 40h12v2h-12z M104 46h8v2h-8z" },
        { x: 160, icon: "M170 30c8 0 14 6 14 14s-6 14-14 14-14-6-14-14 6-14 14-14zm0 6v8m0 4h.01" },
        { x: 230, icon: "M240 35h20v20H240z M245 40h10v2h-10z M245 46h10v2h-10z M245 52h6v2h-6z" },
        { x: 300, icon: "M310 28h20v24H310z M315 34h10v10h-10z M315 48h10v2h-10z" },
      ].map((item, i) => (
        <g key={i} transform={`translate(${item.x}, 0)`}>
          <rect x="0" y="20" width="40" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <path d={item.icon} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
          {i < 4 && (
            <line x1="44" y1="40" x2="66" y2="40" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
          )}
        </g>
      ))}
    </svg>
  )
}

export function SolutionHubSvg({ className }: { className?: string }) {
  const items = [
    { angle: 0, label: "Моб. приложение" },
    { angle: 60, label: "ИИ" },
    { angle: 120, label: "Платежи" },
    { angle: 180, label: "1С" },
    { angle: 240, label: "План-факт" },
    { angle: 300, label: "Автоприход" },
  ]
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <circle cx="200" cy="150" r="40" fill="#3b82f6" />
      <path d="M200 130v40M180 150h40M188 138l24 24M212 138l-24 24" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {items.map((item, i) => {
        const rad = (item.angle * Math.PI) / 180
        const x = 200 + Math.cos(rad) * 110
        const y = 150 + Math.sin(rad) * 90
        return (
          <g key={i}>
            <line x1="200" y1="150" x2={x} y2={y} stroke="#93c5fd" strokeWidth="2" />
            <circle cx={x} cy={y} r="24" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
            <circle cx={x} cy={y} r="6" fill="#3b82f6" />
          </g>
        )
      })}
    </svg>
  )
}

export function ProcessStepsSvg({ className }: { className?: string }) {
  const steps = ["1", "2", "3", "4", "5", "6", "7", "8"]
  return (
    <svg viewBox="0 0 400 100" className={cn("h-auto w-full", className)} aria-hidden>
      <line x1="30" y1="50" x2="370" y2="50" stroke="#cbd5e1" strokeWidth="3" />
      {steps.map((step, i) => {
        const x = 30 + i * 48
        return (
          <g key={step}>
            <circle cx={x} cy="50" r="18" fill="#3b82f6" />
            <text x={x} y="55" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">
              {step}
            </text>
            <circle cx={x} cy="80" r="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
          </g>
        )
      })}
    </svg>
  )
}

export function PhoneFormSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-xs", className)} aria-hidden>
      <rect x="120" y="20" width="160" height="260" rx="20" fill="#1e293b" />
      <rect x="130" y="40" width="140" height="220" rx="4" fill="#fff" />
      <rect x="145" y="60" width="110" height="14" rx="3" fill="#e2e8f0" />
      <text x="150" y="70" fill="#64748b" fontSize="7">Что закупить</text>
      <rect x="145" y="82" width="110" height="14" rx="3" fill="#e2e8f0" />
      <text x="150" y="92" fill="#64748b" fontSize="7">Количество</text>
      <rect x="145" y="104" width="110" height="14" rx="3" fill="#e2e8f0" />
      <text x="150" y="114" fill="#64748b" fontSize="7">Срок</text>
      <rect x="145" y="126" width="110" height="14" rx="3" fill="#e2e8f0" />
      <text x="150" y="136" fill="#64748b" fontSize="7">Заказ 1С</text>
      <rect x="145" y="155" width="110" height="22" rx="4" fill="#3b82f6" />
      <text x="200" y="170" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="600">
        Создать заявку
      </text>
    </svg>
  )
}

export function BitrixCardSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-md", className)} aria-hidden>
      <rect x="60" y="40" width="280" height="220" rx="12" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="60" y="40" width="280" height="36" rx="12" fill="#3b82f6" />
      <rect x="60" y="64" width="280" height="12" fill="#3b82f6" />
      <text x="80" y="63" fill="#fff" fontSize="12" fontWeight="600">Карточка заявки — Битрикс24</text>
      {["Поставщик: ООО «СтройТорг»", "Сумма: 245 000 ₽", "Позиции: 12", "Статус: Ожидает счёт"].map(
        (line, i) => (
          <g key={i}>
            <rect x="80" y={90 + i * 32} width="240" height="22" rx="4" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="90" y={105 + i * 32} fill="#1e293b" fontSize="10">
              {line}
            </text>
          </g>
        )
      )}
      <rect x="80" y="220" width="110" height="24" rx="4" fill="#3b82f6" />
      <text x="135" y="236" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">
        Загрузить счёт
      </text>
      <path d="M220 232l8-8 8 8M228 232v10" stroke="#3b82f6" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function AiInvoiceSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <rect x="30" y="80" width="100" height="120" rx="6" fill="#fef2f2" stroke="#fca5a5" strokeWidth="2" />
      <text x="80" y="70" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="600">PDF</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="45" y1={100 + i * 18} x2={115 - i * 8} y2={105 + i * 16} stroke="#fca5a5" strokeWidth="2" />
      ))}
      <path d="M160 140 L200 140 L190 120 L210 140 L190 160 Z" fill="#3b82f6" />
      <circle cx="200" cy="140" r="22" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
      <path d="M200 128c6 0 10 4 10 10s-4 10-10 10" stroke="#3b82f6" strokeWidth="2" fill="none" />
      <rect x="250" y="80" width="120" height="120" rx="6" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
      <text x="260" y="100" fill="#64748b" fontSize="8" fontWeight="600">Товар</text>
      <text x="310" y="100" fill="#64748b" fontSize="8" fontWeight="600">Цена</text>
      <text x="345" y="100" fill="#64748b" fontSize="8" fontWeight="600">Кол-во</text>
      {[
        ["Труба 50мм", "1 200", "100"],
        ["Кабель", "85", "500"],
        ["Крепёж", "12", "200"],
      ].map((row, i) =>
        row.map((cell, j) => (
          <text key={`${i}-${j}`} x={260 + j * 55} y={120 + i * 22} fill="#1e293b" fontSize="8">
            {cell}
          </text>
        ))
      )}
    </svg>
  )
}

export function ApprovalSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-md", className)} aria-hidden>
      <rect x="70" y="50" width="260" height="200" rx="10" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
      <text x="90" y="85" fill="#1e293b" fontSize="11" fontWeight="600">Процент платежа: 30%</text>
      <rect x="90" y="100" width="80" height="24" rx="12" fill="#3b82f6" />
      <text x="130" y="116" textAnchor="middle" fill="#fff" fontSize="9">Предоплата</text>
      <rect x="180" y="100" width="80" height="24" rx="12" fill="#f1f5f9" stroke="#e2e8f0" />
      <text x="220" y="116" textAnchor="middle" fill="#64748b" fontSize="9">Постоплата</text>
      <rect x="90" y="145" width="100" height="50" rx="4" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="210" y="145" width="100" height="50" rx="4" fill="#f8fafc" stroke="#e2e8f0" />
      <circle cx="110" cy="165" r="4" fill="#3b82f6" />
      <circle cx="230" cy="175" r="4" fill="#3b82f6" />
      <rect x="130" y="215" width="140" height="26" rx="6" fill="#22c55e" />
      <text x="200" y="232" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">
        Согласовать
      </text>
    </svg>
  )
}

export function PaymentRegistrySvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <rect x="40" y="60" width="320" height="180" rx="8" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
      {["Поставщик", "Сумма", "Оплачено", "Остаток"].map((col, i) => (
        <text key={col} x={60 + i * 75} y="85" fill="#64748b" fontSize="9" fontWeight="600">
          {col}
        </text>
      ))}
      {[
        ["СтройТорг", "245 000", "73 500", "171 500"],
        ["МетСнаб", "180 000", "180 000", "0"],
        ["Электро+", "95 000", "0", "95 000"],
      ].map((row, ri) => (
        <g key={ri}>
          <rect
            x="50"
            y={95 + ri * 35}
            width="300"
            height="28"
            rx="4"
            fill={ri === 0 ? "#eff6ff" : "#f8fafc"}
            stroke={ri === 0 ? "#3b82f6" : "#e2e8f0"}
          />
          {row.map((cell, ci) => (
            <text key={ci} x={60 + ci * 75} y={113 + ri * 35} fill="#1e293b" fontSize="9">
              {cell}
            </text>
          ))}
          {ri === 0 && (
            <rect x="310" y="99" width="36" height="14" rx="3" fill="#3b82f6" />
          )}
        </g>
      ))}
      <text x="310" y="109" fill="#fff" fontSize="7" fontWeight="600">СЕГОДНЯ</text>
      <rect x="50" y="205" width="300" height="28" rx="4" fill="#1e293b" />
      <text x="200" y="223" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">
        Итого к оплате: 266 500 ₽
      </text>
    </svg>
  )
}

export function PhoneProgressSvg({ className }: { className?: string }) {
  const steps = ["Создана", "Снабженец", "ИИ", "Соглас.", "Платёж", "Оплачено"]
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-xs", className)} aria-hidden>
      <rect x="120" y="20" width="160" height="260" rx="20" fill="#1e293b" />
      <rect x="130" y="40" width="140" height="220" rx="4" fill="#fff" />
      <line x1="145" y1="80" x2="255" y2="80" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      <line x1="145" y1="80" x2="220" y2="80" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
      {steps.map((step, i) => {
        const x = 145 + i * 22
        return (
          <g key={step}>
            <circle cx={x} cy="80" r="6" fill={i <= 4 ? "#3b82f6" : "#e2e8f0"} />
            <text x={x} y="100" textAnchor="middle" fill="#64748b" fontSize="5">
              {step}
            </text>
          </g>
        )
      })}
      <rect x="145" y="120" width="110" height="8" rx="4" fill="#e2e8f0" />
      <rect x="145" y="120" width="75" height="8" rx="4" fill="#3b82f6" />
      <text x="200" y="145" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="600">
        80% выполнено
      </text>
    </svg>
  )
}

export function OneCSyncSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <rect x="40" y="100" width="100" height="80" rx="8" fill="#3b82f6" />
      <text x="90" y="145" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Битрикс24</text>
      <rect x="260" y="100" width="100" height="80" rx="8" fill="#ef4444" />
      <text x="310" y="145" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">1С</text>
      <line x1="145" y1="140" x2="255" y2="140" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1c)" />
      <defs>
        <marker id="arrow1c" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#64748b" />
        </marker>
      </defs>
      <text x="200" y="125" textAnchor="middle" fill="#64748b" fontSize="9">Автоматически</text>
      <rect x="280" y="200" width="80" height="60" rx="4" fill="#fff" stroke="#ef4444" strokeWidth="2" />
      <text x="320" y="225" textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="600">
        Приходная
      </text>
      <text x="320" y="240" textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="600">
        накладная
      </text>
    </svg>
  )
}

export function PlanFactSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <rect x="40" y="40" width="320" height="24" rx="6" fill="#e2e8f0" />
      <rect x="40" y="40" width="205" height="24" rx="6" fill="#3b82f6" />
      <text x="200" y="90" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="600">
        64% от плана
      </text>
      <text x="60" y="58" fill="#fff" fontSize="10" fontWeight="600">Факт</text>
      <text x="300" y="58" fill="#64748b" fontSize="10">План</text>
    </svg>
  )
}

export function AnalyticsTableSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("h-auto w-full max-w-lg", className)} aria-hidden>
      <rect x="40" y="60" width="320" height="180" rx="8" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
      {["Продукт", "Поставщик", "Цена", "Дата"].map((col, i) => (
        <text key={col} x={60 + i * 75} y="85" fill="#64748b" fontSize="9" fontWeight="600">
          {col}
        </text>
      ))}
      {[
        ["Труба 50мм", "СтройТорг", "1 200 ₽", "12.05"],
        ["Кабель", "Электро+", "85 ₽", "10.05"],
        ["Крепёж", "МетСнаб", "12 ₽", "08.05"],
      ].map((row, ri) =>
        row.map((cell, ci) => (
          <text key={`${ri}-${ci}`} x={60 + ci * 75} y={110 + ri * 30} fill="#1e293b" fontSize="9">
            {cell}
          </text>
        ))
      )}
    </svg>
  )
}

export function WaveSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 60" className={cn("mx-auto h-auto max-w-md", className)} aria-hidden>
      <path
        d="M0 30 Q100 0 200 30 T400 30 V60 H0 Z"
        fill="#3b82f6"
        opacity="0.15"
      />
    </svg>
  )
}

export function IconX({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("size-5 shrink-0", className)} aria-hidden>
      <circle cx="50" cy="50" r="40" fill="#fef2f2" />
      <path d="M35 35 L65 65 M65 35 L35 65" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function SmallIcon({ type, className }: { type: string; className?: string }) {
  const icons: Record<string, string> = {
    phone: "M35 20h30v60H35z M42 25h16v40H42z",
    brain: "M50 25c10 0 18 8 18 18 0 8-5 14-12 16v11H44V59c-7-2-12-8-12-16 0-10 8-18 18-18z",
    wallet: "M25 35h50v30H25z M25 35c0-8 8-15 18-15h14c10 0 18 7 18 15 M60 50h15",
    doc: "M30 25h25l15 15v35H30z M55 25v15h15",
    chart: "M25 70V45 M45 70V35 M65 70V50 M85 70V30",
    check: "M30 50 L45 65 L75 35",
  }
  return (
    <svg viewBox="0 0 100 100" className={cn("size-10", className)} aria-hidden>
      <rect width="100" height="100" rx="16" fill="#eff6ff" />
      <path d={icons[type] ?? icons.doc} fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CalendarIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

export function CalculatorIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="8" y2="10.01" />
      <line x1="12" y1="10" x2="12" y2="10.01" />
      <line x1="16" y1="10" x2="16" y2="10.01" />
      <line x1="8" y1="14" x2="8" y2="14.01" />
      <line x1="12" y1="14" x2="12" y2="14.01" />
      <line x1="16" y1="14" x2="16" y2="14.01" />
      <line x1="8" y1="18" x2="8" y2="18.01" />
      <line x1="12" y1="18" x2="16" y2="18" />
    </svg>
  )
}
