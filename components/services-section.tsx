import { Activity, Cpu, Eye, LayoutDashboard, Layers, Settings } from "lucide-react"

const services = [
  {
    title: "AI Аналитика\nи автоматизация процессов",
    description:
      "Оптимизируем внутренние процессы компании за счёт внедрения нейронных сетей и систем принятия решений.",
    icon: Activity,
    size: "small",
  },
  {
    title: "Корпоративные\nAI-платформы",
    description: "Создаём кастомные решения для управления бизнесом, интегрированные в существующую инфраструктуру.",
    icon: Cpu,
    size: "large",
  },
  {
    title: "Предиктивная аналитика",
    description: "Прогнозируем ключевые бизнес-показатели, спрос, производственные риски и финансовые колебания.",
    icon: Eye,
    size: "medium",
  },
  {
    title: "Интеллектуальные\nдашборды",
    description: "Разрабатываем визуальные системы контроля KPI, эффективности и рисков.",
    icon: LayoutDashboard,
    size: "medium",
  },
  {
    title: "Разработка и интеграция\nML-моделей",
    description: "Создаём, обучаем и внедряем модели машинного обучения под задачи клиента.",
    icon: Layers,
    size: "medium",
  },
  {
    title: "Технический консалтинг",
    description: "Проводим аудит цифровой зрелости компании, формируем стратегию внедрения искусственного интеллекта.",
    icon: Settings,
    size: "medium",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="layout">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="mb-4 text-sm text-card-foreground">[Наши компетенции]</p>
          <h2 className="decorate-text text-4xl leading-tight md:text-5xl lg:text-6xl">
            Где технологии встречаются
            <br className="hidden md:inline" /> с бизнесом
          </h2>
        </div>

        {/* Services Grid - Bento Layout */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Card 1 - AI Analytics (Small) */}
          <div className="group lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl md:text-2xl">
                {services[0].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[0].description}</p>
            </div>
          </div>

          {/* Card 2 - Corporate AI Platforms (Large) */}
          <div className="group lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl font-medium md:text-2xl">
                {services[1].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[1].description}</p>
            </div>
          </div>

          {/* Card 3 - Intelligent Dashboards */}
          <div className="group lg:col-span-3">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <LayoutDashboard className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl font-medium md:text-2xl">
                {services[3].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[3].description}</p>
            </div>
          </div>

          {/* Card 4 - ML Models Development */}
          <div className="group lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <Layers className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl font-medium md:text-2xl">
                {services[4].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[4].description}</p>
            </div>
          </div>

          {/* Card 5 - Predictive Analytics */}
          <div className="group lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl font-medium md:text-2xl">
                {services[2].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[2].description}</p>
            </div>
          </div>

          {/* Card 6 - Technical Consulting */}
          <div className="group lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl bg-card p-6 md:p-8">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-card-foreground">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 whitespace-pre-line text-xl font-medium md:text-2xl">
                {services[5].title}
              </h3>
              <p className="text-sm font-manrope text-card-foreground md:text-base">{services[5].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
