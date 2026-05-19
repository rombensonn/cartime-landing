import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";

const checks = [
  "двигатель",
  "ходовую часть",
  "электрику",
  "ошибки по диагностике",
  "общее состояние автомобиля",
  "признаки скрытых проблем",
];

export function PrePurchaseCheck() {
  return (
    <AnimatedSection className="section-shell py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Авто с пробегом"
          title="Проверка автомобиля перед покупкой — от 5000 ₽"
          text="Перед покупкой автомобиля с пробегом важно понять его реальное техническое состояние. В CarTime проверят основные узлы, выявят возможные неисправности и помогут принять решение без лишнего риска."
        />
        <div className="industrial-panel p-5 text-white md:p-6">
          <h3 className="text-xl font-black text-white">Что можно проверить</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {checks.map((item) => (
              <div key={item} className="flex items-center gap-3 border border-white/12 bg-white/8 p-3">
                <CheckCircle2 className="shrink-0 text-[#f47a1c]" size={20} aria-hidden="true" />
                <span className="font-semibold text-white/84">{item}</span>
              </div>
            ))}
          </div>
          <a href="#lead" className="btn btn-primary mt-6">
            <CalendarCheck size={18} aria-hidden="true" />
            Записаться на проверку авто
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
