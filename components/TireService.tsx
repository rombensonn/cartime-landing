import { CalendarCheck, CircleDot } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";

const tireItems = [
  "Шиномонтаж от 1000 ₽",
  "Ремонт проколов",
  "Балансировка колёс",
  "Сезонное хранение шин",
  "Выездной шиномонтаж",
];

export function TireService() {
  return (
    <AnimatedSection className="bg-[#fbfaf6] py-16 md:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Шины и сезон"
          title="Шиномонтаж, балансировка и хранение шин"
          text="В CarTime можно переобуть автомобиль, отремонтировать прокол, выполнить балансировку и оставить шины на сезонное хранение."
        />
        <div className="grid gap-4 md:grid-cols-5">
          {tireItems.map((item, index) => (
            <article key={item} className="service-card p-5 pl-6">
              <span className="mb-5 block text-xs font-black text-[#bd5310]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <CircleDot className="mb-4 text-[#f47a1c]" size={26} aria-hidden="true" />
              <h3 className="font-black text-[#151719]">{item}</h3>
            </article>
          ))}
        </div>
        <a href="#lead" className="btn btn-primary mt-7">
          <CalendarCheck size={18} aria-hidden="true" />
          Записаться на шиномонтаж
        </a>
      </div>
    </AnimatedSection>
  );
}
