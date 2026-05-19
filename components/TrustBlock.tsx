import { BadgeCheck, CalendarDays, ClipboardCheck, Coins, ShieldCheck, Wrench } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

const items = [
  {
    icon: ClipboardCheck,
    title: "Сначала диагностика — потом ремонт",
    text: "Не начинаем работы вслепую. Сначала выявляем причину, объясняем варианты решения и согласуем дальнейшие действия.",
  },
  {
    icon: Coins,
    title: "Понятные цены от конкретной суммы",
    text: "По основным услугам указаны стартовые цены. Итог зависит от автомобиля, состояния узла и объёма работ.",
  },
  {
    icon: BadgeCheck,
    title: "Работы согласуются заранее",
    text: "Перед ремонтом обсуждаем стоимость, сроки и необходимые запчасти.",
  },
  {
    icon: Wrench,
    title: "Много задач в одном месте",
    text: "Диагностика, ходовая, электрика, ТО, сход-развал, шиномонтаж и проверка авто перед покупкой.",
  },
  {
    icon: CalendarDays,
    title: "Работаем каждый день",
    text: "Можно записаться в удобный день с 09:00 до 21:00.",
  },
  {
    icon: ShieldCheck,
    title: "Есть гарантия",
    text: "На выполненные работы предоставляется гарантия.",
  },
];

export function TrustBlock() {
  return (
    <AnimatedSection className="section-shell py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div className="industrial-panel cut-corner p-6 text-white md:p-8">
          <p className="mb-5 inline-flex border border-[#f47a1c]/50 px-3 py-2 text-sm font-black text-[#ff8a24]">
            доверие без громких обещаний
          </p>
          <h2 className="text-balance text-3xl font-black leading-tight md:text-4xl">
            Почему владельцы авто выбирают CarTime
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/70">
            Главный акцент — понятная диагностика, согласование стоимости и возможность решить
            большинство вопросов по машине в одном месте.
          </p>
          <div className="mt-8 grid grid-cols-3 border border-white/12">
            <div className="border-r border-white/12 p-4">
              <p className="text-2xl font-black">4,5</p>
              <p className="mt-1 text-xs font-semibold text-white/58">рейтинг</p>
            </div>
            <div className="border-r border-white/12 p-4">
              <p className="text-2xl font-black">09-21</p>
              <p className="mt-1 text-xs font-semibold text-white/58">ежедневно</p>
            </div>
            <div className="p-4">
              <p className="text-2xl font-black">от 1000</p>
              <p className="mt-1 text-xs font-semibold text-white/58">диагностика</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group grid gap-4 border border-[#d8d1c3] bg-[#fbfaf6]/88 p-4 shadow-[0_12px_34px_rgba(20,20,20,0.06)] transition hover:-translate-y-0.5 hover:border-[#f47a1c]/50 md:grid-cols-[72px_1fr]"
              >
                <div className="flex items-center gap-3 md:block">
                  <span className="block text-sm font-black text-[#bd5310]">
                    0{index + 1}
                  </span>
                  <span className="mt-3 flex h-11 w-11 items-center justify-center bg-[#111315] text-[#f47a1c] md:mt-3">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#151719]">{item.title}</h3>
                  <p className="mt-2 text-[#666b70]">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
