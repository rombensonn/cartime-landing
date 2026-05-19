import { CalendarCheck, ChevronRight, Wrench } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";
import { additionalServices, mainServices } from "@/data/services";

export function Services() {
  return (
    <AnimatedSection
      id="services"
      className="scroll-mt-28 bg-[linear-gradient(180deg,#fbfaf6_0%,#f1eee6_100%)] py-16 md:py-24"
    >
      <div className="section-shell">
        <SectionHeader
          eyebrow="Услуги и направления"
          title="Услуги автосервиса"
          text="Карточки помогают быстро понять, есть ли нужная работа. Итоговая стоимость зависит от автомобиля и согласуется перед ремонтом."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mainServices.map((service, index) => (
            <article
              key={service.title}
              className={`service-card flex flex-col p-5 pl-6 transition hover:-translate-y-1 hover:shadow-xl ${
                index === 0 ? "service-card-featured md:col-span-2 xl:col-span-2 xl:text-white" : ""
              }`}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <p
                  className={`steel-label ${
                    index === 0 ? "xl:border-white/14 xl:bg-white/10 xl:text-[#ffb16d]" : ""
                  }`}
                >
                  {service.category}
                </p>
                <Wrench className="text-[#f47a1c]" size={22} aria-hidden="true" />
              </div>
              <h3 className={`text-xl font-black leading-tight ${index === 0 ? "xl:text-white" : "text-[#151719]"}`}>
                {service.title}
              </h3>
              <p className={`mt-3 ${index === 0 ? "xl:text-white/68" : "text-[#666b70]"}`}>
                {service.description}
              </p>
              <ul className={`mt-4 grid gap-2 text-sm ${index === 0 ? "xl:text-white/72" : "text-[#3c4044]"}`}>
                {service.includes.slice(0, 3).map((item) => (
                  <li key={item} className="flex gap-2">
                    <ChevronRight className="mt-0.5 shrink-0 text-[#f47a1c]" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className={`text-2xl font-black ${index === 0 ? "xl:text-white" : "text-[#151719]"}`}>
                  {service.price}
                </p>
                <a href="#lead" className={index === 0 ? "btn btn-primary" : "btn btn-secondary"}>
                  <CalendarCheck size={18} aria-hidden="true" />
                  {service.cta || "Записаться"}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 border border-[#d8d1c3] bg-[#111315] p-5 text-white md:p-6">
          <h3 className="text-xl font-black text-white">Дополнительные направления работ</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {additionalServices.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-sm font-semibold text-white/76"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
