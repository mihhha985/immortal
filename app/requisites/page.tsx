import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

type RequisiteItem = {
  label: string
  value: string | string[]
}

const requisites: RequisiteItem[] = [
  {
    label: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435",
    value: "\u041e\u041e\u041e \u00abImm0rtal\u00bb",
  },
  {
    label: "\u0418\u041d\u041d",
    value: "0000000000",
  },
  {
    label: "\u041e\u0413\u0420\u041d",
    value: "0000000000000",
  },
  {
    label: "\u041d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430",
    value: "+7 (000) 000-00-00",
  },
  {
    label: "\u041f\u043e\u0447\u0442\u0430",
    value: "hello@immortal.com",
  },
  {
    label: "\u041e\u041a\u0412\u042d\u0414",
    value: "62.01 \u2014 \u0420\u0430\u0437\u0440\u0430\u0431\u043e\u0442\u043a\u0430 \u041f\u041e",
  },
  {
    label: "\u042e\u0440. \u0430\u0434\u0440\u0435\u0441",
    value: "\u0031\u0032\u0033\u0034\u0035\u0036, \u0433. \u041c\u043e\u0441\u043a\u0432\u0430, \u0443\u043b. \u041f\u0440\u0438\u043c\u0435\u0440\u043d\u0430\u044f, \u0434. 10",
  },
  {
    label: "\u0424\u0430\u043a\u0442. \u0430\u0434\u0440\u0435\u0441",
    value: "\u0031\u0032\u0033\u0034\u0035\u0036, \u0433. \u041c\u043e\u0441\u043a\u0432\u0430, \u0443\u043b. \u041f\u0440\u0438\u043c\u0435\u0440\u043d\u0430\u044f, \u0434. 10",
  },
  {
    label: "\u0412\u0438\u0434\u044b \u0434\u0435\u044f\u0442\u0435\u043b\u044c\u043d\u043e\u0441\u0442\u0438",
    value: [
      "Разработка, внедрение и сопровождение AI-решений,",
      "аналитических и автоматизированных систем.",
    ],
  },
]

export default function RequisitesPage() {
  return (
    <main className="min-h-screen text-foreground">
      <Header />

      <section className="relative pt-36 pb-24">
        <div
          className="absolute inset-0 -z-10 opacity-80"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, rgba(255, 255, 255, 0.08) 0%, rgba(8, 8, 8, 0) 70%)",
          }}
        />

        <div className="layout">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight decorate-text">
              Реквизиты
            </h1>
          </div>

          <div className="mt-16 rounded-[24px] border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] p-4">
            <dl className="divide-y divide-white/5">
              {requisites.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-3 px-4 py-2 sm:px-8 sm:py-4 md:flex-row md:items-baseline md:gap-8"
                >
                  <dt className="font-medium text-card-foreground md:w-1/3 lg:w-1/4">
                    {item.label}
                  </dt>
                  <dd className="text-sm md:flex-1 md:text-right">
                    {Array.isArray(item.value) ? (
                      item.value.map((line, index) => (
                        <span
                          key={`${item.label}-${index}`}
                          className={`block ${index > 0 ? "text-base font-normal text-card-foreground md:text-right" : ""}`}
                        >
                          {line}
                        </span>
                      ))
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
