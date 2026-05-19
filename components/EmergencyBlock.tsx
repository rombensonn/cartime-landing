import { PhoneCall, TriangleAlert } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { business } from "@/data/business";

export function EmergencyBlock() {
  return (
    <AnimatedSection className="py-14 md:py-20">
      <div className="section-shell grid gap-6 border border-[#f47a1c]/28 bg-[linear-gradient(135deg,#fff2e5,#fbfaf6_52%,#e8ded0)] p-6 shadow-[0_24px_70px_rgba(189,83,16,0.14)] md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-black text-[#c65d0e]">
            <TriangleAlert size={18} aria-hidden="true" />
            Срочная ситуация
          </p>
          <h2 className="text-balance text-3xl font-black leading-tight text-[#151719]">
            Сломались по дороге или машина нужна срочно?
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-[#4b4f53]">
            В CarTime можно обратиться с внеплановой проблемой: электрика, ходовая, ошибка на
            панели, неисправность после поездки или срочная диагностика. Если есть свободное окно,
            постараемся принять автомобиль как можно быстрее.
          </p>
        </div>
        <a href={business.phoneHref} className="btn btn-primary">
          <PhoneCall size={19} aria-hidden="true" />
          Позвонить в сервис
        </a>
      </div>
    </AnimatedSection>
  );
}
