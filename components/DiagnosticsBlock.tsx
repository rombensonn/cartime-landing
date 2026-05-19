import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";

const points = [
  "Покажем выявленные неисправности",
  "Объясним причину простыми словами",
  "Предложим варианты решения",
  "Согласуем работы и стоимость",
  "Ответим на вопросы до начала ремонта",
];

export function DiagnosticsBlock() {
  return (
    <AnimatedSection className="bg-[#111315] py-16 text-white md:py-24">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
        <SectionHeader
          eyebrow="Прозрачная диагностика"
          title="После диагностики вы понимаете, что происходит с автомобилем"
          text="Главная задача диагностики — не просто найти ошибку, а объяснить, что она означает, насколько проблема критична и какие есть варианты ремонта. Так проще принять решение и не платить за лишние работы."
          light
        />
        <div className="border-l-4 border-[#f47a1c] bg-white/[0.055] p-5 md:p-6">
          <div className="grid gap-3">
            {points.map((point, index) => (
              <div key={point} className="grid grid-cols-[36px_1fr] items-center gap-3 border border-white/12 bg-white/8 p-3">
                <span className="text-xs font-black text-white/42">{String(index + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-[#f47a1c]" size={20} aria-hidden="true" />
                <span className="font-bold text-white/90">{point}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
