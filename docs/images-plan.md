# План изображений для лендинга «Автоматизация снабжения»

Документ для пошаговой замены текущих SVG-заглушек на нормальные иллюстрации и иконки.

**Как пользоваться:** идите сверху вниз по таблице. Для каждого пункта — сделали файл → положили в `public/images/` → отметили галочку → обновили компонент (указан в колонке «Куда вставить»).

---

## 1. Общие правила

### Стиль
- **Стиль:** flat / semi-flat, без фотореализма
- **Палитра:** синий `#3b82f6`, белый `#ffffff`, светло-серый фон `#f8fafc`, текст `#1e293b`
- **Акценты:** красный `#ef4444` только для 1С и «проблем»; зелёный `#22c55e` для кнопок «Согласовать»
- **Шрифт в макетах:** Inter (как на сайте)
- **Единый язык:** все UI-мокапы должны выглядеть как одна система, не как 11 разных дизайнов

### Форматы файлов

| Тип | Формат | Зачем |
|-----|--------|-------|
| Иллюстрации секций | **WebP** (+ PNG fallback при необходимости) | Лёгкий вес, хорошо для продакшена |
| Иконки в списках | **SVG** | Чётко на любом экране, маленький размер |
| OG-картинка для SEO | **PNG или JPG 1200×630** | Превью в Telegram, VK, поиске |

### Папки в проекте

```
public/
  images/
    hero/           — крупные иллюстрации первого экрана
    steps/          — 7 шагов процесса (самое важное)
    sections/       — план-факт, аналитика, решение
    icons/          — маленькие иконки для списков и карточек
    seo/
      og-image.png  — превью для соцсетей
```

### Рекомендуемые размеры

| Категория | Ширина | Соотношение | Примечание |
|-----------|--------|-------------|------------|
| Hero | 1200 px | 4:3 или 16:10 | Справа от заголовка на десктопе |
| Шаги процесса | 800–1000 px | 4:3 | В двухколоночной секции |
| Схемы (8 шагов, hub) | 1200 px | 3:1 или 16:9 | Горизонтальные |
| Иконки | 64×64 или 96×96 | 1:1 | SVG preferred |
| OG | 1200×630 | ~1.91:1 | Обязательно для SEO |

---

## 2. Приоритеты

### Сделать в первую очередь (сильнее всего влияют на впечатление)
1. `hero-flow.webp` — первый экран
2. `step-04-ai-invoice.webp` — ключевой шаг с ИИ
3. `step-01-mobile-form.webp` — заявка с телефона
4. `step-08-1c-sync.webp` — интеграция с 1С
5. `og-image.png` — для расшаривания ссылки

### Можно во вторую очередь
6. Остальные шаги (2–3, 5, 6, 7)
7. `solution-hub.webp`, `process-timeline.webp`
8. `plan-fact.webp`, `analytics-table.webp`

### Можно оставить простыми иконками (SVG)
- Красные «X» в блоке болей
- Мелкие иконки в «Что вы получаете» и «Кому и зачем»
- Календарь и калькулятор в CTA (уже есть inline SVG)

---

## 3. Полный чеклист изображений

Отмечайте по мере готовности: `[ ]` → `[x]`

---

### Блок A — Первый экран и обзор

#### A1. Hero — схема процесса
- [ ] **Файл:** `public/images/hero/hero-flow.webp`
- [ ] **Размер:** 1200×900 px (4:3)
- [ ] **Секция сайта:** Обложка, `#hero`
- [ ] **Сейчас заменяет:** `HeroFlowSvg` в `src/components/sections/HeroSection.tsx`
- [ ] **Что должно быть на картинке:**
  - 5 блоков слева направо: телефон → документ → мозг/ИИ → кошелёк → облако/1С
  - Стрелки между блоками
  - Подписи необязательны, главное — понятный поток
- [ ] **Промпт для дизайнера / AI:**
  > Flat illustration, supply chain automation flow: smartphone → document → AI brain → wallet → ERP cloud labeled 1C. Connected with arrows left to right. Colors: blue #3b82f6, white, light gray #f8fafc. Minimal, clean, no text clutter. White background.

---

#### A2. Боли — иконка «проблема»
- [ ] **Файл:** `public/images/icons/pain-x.svg` (или набор из 1 файла)
- [ ] **Размер:** 40×40 px
- [ ] **Секция:** «Это знакомо вашему бизнесу?»
- [ ] **Сейчас заменяет:** `IconX` в `src/components/sections/PainSection.tsx`
- [ ] **Что должно быть:** красный круг с белым крестиком, flat
- [ ] **Промпт:**
  > Simple flat icon, red circle with white X mark, 40px, minimal.

**Примечание:** можно не делать отдельный файл — достаточно одной хорошей SVG-иконки или lucide-react `XCircle`.

---

#### A3. Решение — hub-схема
- [ ] **Файл:** `public/images/sections/solution-hub.webp`
- [ ] **Размер:** 800×600 px
- [ ] **Секция:** «Знакомьтесь: Система автоматизации снабжения», `#solution`
- [ ] **Сейчас заменяет:** `SolutionHubSvg` в `src/components/sections/SolutionSection.tsx`
- [ ] **Что должно быть:**
  - Центр: шестерёнка / ядро системы
  - 6 лучей к иконкам: моб. приложение, ИИ, платежи, 1С, план-факт, автоприход
- [ ] **Промпт:**
  > Hub diagram, center gear icon, 6 rays to small icons: mobile app, AI, payments, 1C ERP, plan vs fact chart, auto receipt. Flat blue #3b82f6 style, white background.

---

#### A4. 8 шагов — горизонтальная линия
- [ ] **Файл:** `public/images/sections/process-timeline.webp`
- [ ] **Размер:** 1200×400 px (широкая)
- [ ] **Секция:** «8 шагов от заявки до накладной», `#process`
- [ ] **Сейчас заменяет:** `ProcessStepsSvg` в `src/components/sections/ProcessSection.tsx`
- [ ] **Что должно быть:**
  - Горизонтальная линия, 8 кружков с номерами 1–8
  - Под каждым — маленькая пиктограмма (телефон, карточка, PDF, ИИ, галочка, таблица, статус, 1С)
- [ ] **Промпт:**
  > Horizontal timeline infographic, 8 numbered steps with small icons below each. Clean flat design, blue accents. Wide format 3:1.

**Альтернатива:** оставить текстовый список из 8 пунктов без картинки — на мобильном timeline всё равно плохо читается.

---

### Блок B — 7 шагов процесса (главный контент)

Каждый шаг — **отдельная иллюстрация**. Это UI-мокапы, они должны быть максимально похожи друг на друга.

---

#### B1. Шаг 1 — заявка с телефона
- [ ] **Файл:** `public/images/steps/step-01-mobile-form.webp`
- [ ] **Размер:** 800×600 px
- [ ] **Секция:** `#step-1`
- [ ] **Сейчас заменяет:** `PhoneFormSvg` в `src/components/sections/StepsSection.tsx`
- [ ] **Что должно быть:**
  - Мокап смартфона
  - Форма: «Что закупить», «Количество», «Срок», «Заказ 1С»
  - Синяя кнопка «Создать заявку»
- [ ] **Промпт:**
  > Mobile app mockup on smartphone, procurement request form in Russian: What to buy, Quantity, Deadline, 1C Order. Blue submit button "Create request". Flat UI, blue #3b82f6, white screen, subtle phone frame.

---

#### B2. Шаг 2–3 — карточка Битрикс24
- [ ] **Файл:** `public/images/steps/step-02-bitrix-card.webp`
- [ ] **Размер:** 900×650 px
- [ ] **Секция:** `#step-2`
- [ ] **Сейчас заменяет:** `BitrixCardSvg`
- [ ] **Что должно быть:**
  - Карточка CRM в стиле Битрикс24 (синяя шапка)
  - Поля: Поставщик, Сумма, Позиции, Статус
  - Кнопка «Загрузить счёт» + иконка upload
- [ ] **Промпт:**
  > CRM card UI mockup similar to Bitrix24, blue header, fields Supplier, Amount, Items, Status. Button Upload invoice with upload icon. Flat clean interface illustration.

**Совет:** если есть реальный скрин Б24 — размыть чувствительные данные и использовать как основу. Так будет правдоподобнее AI.

---

#### B3. Шаг 4 — ИИ разбирает счёт (КЛЮЧЕВОЙ)
- [ ] **Файл:** `public/images/steps/step-04-ai-invoice.webp`
- [ ] **Размер:** 1000×700 px
- [ ] **Секция:** `#step-4`
- [ ] **Сейчас заменяет:** `AiInvoiceSvg`
- [ ] **Что должно быть:**
  - Слева: PDF с «кривой» таблицей (хаотичные линии)
  - По центру: молния + иконка мозга/ИИ
  - Справа: аккуратная таблица — Товар | Цена | Кол-во (3 строки)
- [ ] **Промпт:**
  > Before-after illustration: left messy PDF invoice scan, center lightning and AI brain icon, right clean structured table with columns Product Price Qty. Flat style, blue accent, white background. Emphasize automation transformation.

**Это самая важная картинка на сайте** — имеет смысл потратить на неё больше времени.

---

#### B4. Шаг 5 — согласование руководителем
- [ ] **Файл:** `public/images/steps/step-05-approval.webp`
- [ ] **Размер:** 800×600 px
- [ ] **Секция:** `#step-5`
- [ ] **Сейчас заменяет:** `ApprovalSvg`
- [ ] **Что должно быть:**
  - «Процент платежа: 30%»
  - Переключатели «Предоплата» / «Постоплата»
  - Мини-календарь с двумя датами
  - Зелёная кнопка «Согласовать»
- [ ] **Промпт:**
  > Approval UI mockup: payment percentage 30%, toggle Prepayment/Postpayment, small calendar with two dates, green Approve button. Flat business software style.

---

#### B5. Шаг 6 — реестр платежей
- [ ] **Файл:** `public/images/steps/step-06-payment-registry.webp`
- [ ] **Размер:** 1000×650 px
- [ ] **Секция:** `#step-6`
- [ ] **Сейчас заменяет:** `PaymentRegistrySvg`
- [ ] **Что должно быть:**
  - Таблица: Поставщик | Сумма | Оплачено | Остаток
  - 3 строки данных
  - Первая строка подсвечена синим, бейдж «СЕГОДНЯ»
  - Итоговая строка внизу
- [ ] **Промпт:**
  > Payment registry table UI, columns Supplier Amount Paid Remaining, first row highlighted blue with TODAY badge, total row at bottom. Flat spreadsheet style illustration.

---

#### B6. Шаг 7 — статус заявки на телефоне
- [ ] **Файл:** `public/images/steps/step-07-mobile-status.webp`
- [ ] **Размер:** 800×600 px
- [ ] **Секция:** `#step-7`
- [ ] **Сейчас заменяет:** `PhoneProgressSvg`
- [ ] **Что должно быть:**
  - Мокап телефона
  - Stepper / progress: создана → снабженец → ИИ → согласование → платёж → оплачено
  - Текущий шаг подсвечен синим
- [ ] **Промпт:**
  > Smartphone mockup with horizontal progress tracker 6 steps: created, procurement, AI, approval, payment, paid. Active step highlighted blue. Flat mobile UI.

---

#### B7. Шаг 8 — синхронизация с 1С
- [ ] **Файл:** `public/images/steps/step-08-1c-sync.webp`
- [ ] **Размер:** 900×550 px
- [ ] **Секция:** `#step-8`
- [ ] **Сейчас заменяет:** `OneCSyncSvg`
- [ ] **Что должно быть:**
  - Блок «Битрикс24» (синий) → стрелка «Автоматически» → блок «1С» (красный)
  - Справа/снизу документ «Приходная накладная»
- [ ] **Промпт:**
  > Integration diagram: Bitrix24 blue box, arrow labeled Automatically, 1C red box, incoming invoice document icon appearing. Flat infographic, clean layout.

---

### Блок C — Дополнительные секции

#### C1. План-факт
- [ ] **Файл:** `public/images/sections/plan-fact.webp`
- [ ] **Размер:** 900×400 px
- [ ] **Секция:** «План-факт без Excel»
- [ ] **Сейчас заменяет:** `PlanFactSvg` в `src/components/sections/PlanFactSection.tsx`
- [ ] **Что должно быть:**
  - Горизонтальный progress bar
  - Серая полоса = план (100%)
  - Синяя полоса = факт (64%)
  - Подпись «64% от плана»
- [ ] **Промпт:**
  > Horizontal progress bar chart, gray full bar plan, blue filled 64% fact, label 64% of plan. Minimal flat chart illustration.

---

#### C2. Аналитика закупок
- [ ] **Файл:** `public/images/sections/analytics-table.webp`
- [ ] **Размер:** 1000×600 px
- [ ] **Секция:** «История закупок → быстрые сметы»
- [ ] **Сейчас заменяет:** `AnalyticsTableSvg` в `src/components/sections/AnalyticsSection.tsx`
- [ ] **Что должно быть:**
  - Таблица: Продукт | Поставщик | Цена | Дата
  - 3 строки: труба, кабель, крепёж
- [ ] **Промпт:**
  > Purchase history table UI, columns Product Supplier Price Date, sample rows pipe cable fasteners. Clean business dashboard flat style.

---

### Блок D — Иконки (мелкие, SVG)

Используются в секциях «Что вы получаете» и «Кому и зачем это нужно».

| # | Файл | Для чего | Секция |
|---|------|----------|--------|
| D1 | `public/images/icons/phone.svg` | Моб. приложение, автор | Features, Roles |
| D2 | `public/images/icons/brain.svg` | ИИ-агент | Features, Roles |
| D3 | `public/images/icons/wallet.svg` | Платежи, финансист | Features, Roles |
| D4 | `public/images/icons/document.svg` | Документы, счета | Features, Roles |
| D5 | `public/images/icons/chart.svg` | Трекинг, график | Features, Roles |
| D6 | `public/images/icons/check.svg` | Согласование | Features, Roles |

- [ ] D1 phone.svg
- [ ] D2 brain.svg
- [ ] D3 wallet.svg
- [ ] D4 document.svg
- [ ] D5 chart.svg
- [ ] D6 check.svg

**Сейчас заменяет:** `SmallIcon` в `src/components/sections/FeaturesSection.tsx` и `RolesSection.tsx`

**Промпт (универсальный для набора):**
> Set of 6 matching flat line icons 64x64: phone, brain, wallet, document, chart, checkmark. Single style, blue #3b82f6 stroke, light blue fill #eff6ff, rounded corners, SVG.

**Альтернатива:** купить/скачать единый набор иконок (Lucide, Phosphor, Heroicons) — быстрее и ровнее, чем рисовать каждую.

---

### Блок E — SEO и брендинг

#### E1. OG-картинка для соцсетей
- [ ] **Файл:** `public/images/seo/og-image.png`
- [ ] **Размер:** 1200×630 px
- [ ] **Куда:** `index.html` → meta `og:image`, `twitter:image`
- [ ] **Что должно быть:**
  - Заголовок: «Автоматизация снабжения»
  - Подзаголовок: «Битрикс24 + ИИ + 1С»
  - Фон: белый/светло-серый, синие акценты
  - Можно мини-схему процесса справа
- [ ] **Промпт:**
  > Social media preview banner 1200x630, title Automation of procurement in Russian, subtitle Bitrix24 + AI + 1C, minimal flat design blue white, small process icons on the right.

#### E2. Favicon (опционально)
- [ ] **Файл:** `public/favicon.svg` (уже есть простой плюс)
- [ ] **Идея:** буква «А» или иконка цепочки снабжения в синем квадрате

---

## 4. Секции БЕЗ отдельных картинок

Эти блоки **не требуют иллюстраций** — достаточно типографики и карточек:

| Секция | Почему без картинки |
|--------|---------------------|
| Результаты внедрения (цифры) | Крупные числа сами по себе работают |
| Стоимость (3 тарифа) | Карточки с ценой |
| CTA | Две кнопки |
| Контакты + форма | Форма и ссылки |
| Футер | Текст и ссылки |

---

## 5. Как вставить готовую картинку в код

После того как файл лежит в `public/images/...`, в компоненте замените SVG на:

```tsx
<img
  src="/images/steps/step-01-mobile-form.webp"
  alt="Форма заявки на закупку в мобильном приложении"
  className="h-auto w-full max-w-lg rounded-xl border border-border shadow-sm"
  loading="lazy"
  width={800}
  height={600}
/>
```

### Карта «файл → компонент»

| Файл | Компонент |
|------|-----------|
| `hero/hero-flow.webp` | `HeroSection.tsx` |
| `sections/solution-hub.webp` | `SolutionSection.tsx` |
| `sections/process-timeline.webp` | `ProcessSection.tsx` |
| `steps/step-01-...webp` | `StepsSection.tsx` (шаг 1) |
| `steps/step-02-...webp` | `StepsSection.tsx` (шаг 2) |
| `steps/step-04-...webp` | `StepsSection.tsx` (шаг 4) |
| `steps/step-05-...webp` | `StepsSection.tsx` (шаг 5) |
| `steps/step-06-...webp` | `StepsSection.tsx` (шаг 6) |
| `steps/step-07-...webp` | `StepsSection.tsx` (шаг 7) |
| `steps/step-08-...webp` | `StepsSection.tsx` (шаг 8) |
| `sections/plan-fact.webp` | `PlanFactSection.tsx` |
| `sections/analytics-table.webp` | `AnalyticsSection.tsx` |
| `icons/*.svg` | `FeaturesSection.tsx`, `RolesSection.tsx` |
| `seo/og-image.png` | `index.html` |

---

## 6. Alt-тексты (для SEO и доступности)

К каждой картинке — осмысленный `alt` на русском:

| Изображение | Alt-текст |
|-------------|-----------|
| Hero flow | «Схема автоматизации: заявка с телефона, документ, ИИ, платёж, 1С» |
| Шаг 1 | «Форма заявки на закупку в мобильном приложении» |
| Шаг 2 | «Карточка заявки в Битрикс24 с загрузкой счёта» |
| Шаг 4 | «ИИ преобразует PDF-счёт в структурированную таблицу» |
| Шаг 5 | «Окно согласования платежа руководителем» |
| Шаг 6 | «Реестр платежей на сегодня для финансиста» |
| Шаг 7 | «Отслеживание статуса заявки в телефоне» |
| Шаг 8 | «Автоматическое создание приходной накладной в 1С» |
| План-факт | «Диаграмма план-факт: 64% бюджета заказа использовано» |
| Аналитика | «Таблица истории закупок для быстрых смет» |

---

## 7. Рекомендуемый порядок работы

```
Неделя 1 — must have
  [ ] hero-flow.webp
  [ ] step-04-ai-invoice.webp
  [ ] step-01-mobile-form.webp
  [ ] og-image.png
  [ ] Вставить в код + проверить на телефоне

Неделя 2 — процесс целиком
  [ ] step-02, 05, 06, 07, 08
  [ ] Вставить все шаги

Неделя 3 — polish
  [ ] solution-hub, process-timeline
  [ ] plan-fact, analytics-table
  [ ] Набор SVG-иконок
  [ ] Сжать WebP (Squoosh, TinyPNG)
```

---

## 8. Инструменты для создания

| Задача | Инструмент |
|--------|------------|
| UI-мокапы | Figma, Penpot |
| AI-иллюстрации | Midjourney, DALL·E, Ideogram |
| Скриншоты Б24/1С | Реальные скрины → blur данных → обрезка |
| Сжатие WebP | [squoosh.app](https://squoosh.app) |
| Набор иконок | [lucide.dev](https://lucide.dev), Heroicons |
| Проверка OG | [opengraph.xyz](https://www.opengraph.xyz) |

---

## 9. Итого: сколько файлов

| Категория | Кол-во | Обязательно |
|-----------|--------|-------------|
| Hero + секции | 4 | 2 (hero + solution) |
| Шаги процесса | 7 | 4 (1, 4, 7, 8) |
| Доп. секции | 2 | 0 |
| Иконки SVG | 6 | 0 (можно Lucide) |
| SEO | 1 | 1 (og-image) |
| **Всего** | **20** | **минимум 7** |

---

## 10. После прохода по плану

Когда картинки готовы, напишите в Cursor:

> «Замени SVG-заглушки на картинки из public/images по docs/images-plan.md»

Или пройдитесь по компонентам из таблицы в разделе 5 вручную.

---

*Документ создан под текущую структуру проекта `suuplySite`. Актуальные компоненты: `src/components/sections/*`, заглушки: `src/components/svg/illustrations.tsx`.*
