import { mainServices } from "@/data/services";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";

export function Pricing() {
  return (
    <AnimatedSection id="pricing" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="Стоимость"
              title="Цены на популярные услуги"
              text="Цены указаны от минимальной стоимости и помогают заранее сориентироваться перед записью."
            />
            <div className="hidden border border-[#d8d1c3] bg-[#fbfaf6] p-5 text-sm leading-6 text-[#666b70] lg:block">
              Перед началом работ мастер объясняет, что входит в диагностику или ремонт, и
              согласует стоимость до выполнения.
            </div>
          </div>

          <div>
            <div className="hidden overflow-hidden border border-[#111315] bg-[#111315] shadow-[0_24px_64px_rgba(20,20,20,0.16)] md:block">
              <table className="w-full border-collapse text-left">
                <thead className="text-white">
                  <tr>
                    <th className="px-5 py-4 text-xs font-black uppercase text-white/54">Услуга</th>
                    <th className="px-5 py-4 text-xs font-black uppercase text-white/54">Что входит</th>
                    <th className="px-5 py-4 text-xs font-black uppercase text-white/54">Цена</th>
                  </tr>
                </thead>
                <tbody>
                  {mainServices.map((service, index) => (
                    <tr key={service.title} className="border-t border-white/10 bg-[#fbfaf6]">
                      <td className="px-5 py-4 align-top font-black text-[#151719]">
                        <span className="mr-3 text-[#bd5310]">{String(index + 1).padStart(2, "0")}</span>
                        {service.title}
                      </td>
                      <td className="px-5 py-4 align-top text-[#666b70]">
                        {service.includes.slice(0, 4).join(", ")}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 align-top">
                        <span className="inline-flex bg-[#fff2e5] px-3 py-2 text-lg font-black text-[#bd5310]">
                          {service.price}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 md:hidden">
              {mainServices.map((service, index) => (
                <article key={service.title} className="service-card p-4 pl-5">
                  <p className="text-xs font-black text-[#bd5310]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-lg font-black text-[#151719]">{service.title}</p>
                  <p className="mt-2 text-sm text-[#666b70]">
                    {service.includes.slice(0, 3).join(", ")}
                  </p>
                  <p className="mt-3 text-xl font-black text-[#bd5310]">{service.price}</p>
                </article>
              ))}
            </div>

            <p className="mt-5 border border-[#d8d1c3] bg-[#fbfaf6] p-4 text-sm leading-6 text-[#666b70]">
              Цены указаны от минимальной стоимости. Точная сумма зависит от марки автомобиля,
              состояния узлов, сложности работ и стоимости запчастей. Перед началом ремонта
              стоимость согласуется.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
