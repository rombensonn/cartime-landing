import Image from "next/image";
import {
  ArrowDown,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Gauge,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { business } from "@/data/business";

const heroFacts = [
  { icon: Star, label: `Рейтинг ${business.rating} на Яндекс.Картах` },
  { icon: CheckCircle2, label: `${business.reviewCount} оценки` },
  { icon: Clock, label: "Ежедневно 09:00-21:00" },
  { icon: Gauge, label: "Диагностика от 1000 ₽" },
  { icon: CheckCircle2, label: "Сход-развал на 3D-оборудовании" },
  { icon: CalendarCheck, label: "Предварительная запись" },
];

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#101214] text-white before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_16%_10%,rgba(244,122,28,0.20),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(95,115,121,0.22),transparent_34%)]"
    >
      <div className="section-shell relative grid items-center gap-10 py-7 sm:py-10 md:py-14 lg:grid-cols-[0.93fr_1.07fr] lg:py-16 xl:gap-14">
        <div className="min-w-0">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-bold text-white/90 backdrop-blur">
            <MapPin size={16} aria-hidden="true" />
            Химки, улица Пожарского, с22
          </p>
          <h1 className="text-balance text-4xl font-black leading-[1.06] md:text-5xl lg:text-6xl">
            Автосервис CarTime в Химках
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-xl font-semibold leading-relaxed text-white/80 md:text-2xl">
            Диагностика, ремонт и шиномонтаж без лишней суеты
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
            Проверим автомобиль, объясним причину неисправности, согласуем стоимость и выполним
            ремонт. Работаем ежедневно с 09:00 до 21:00 на улице Пожарского.
          </p>

          <div className="mt-5 flex w-full min-w-0 max-w-full snap-x gap-3 overflow-x-auto pb-2 sm:mt-7 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
            {heroFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="cut-corner flex min-w-[168px] snap-start items-center gap-3 border border-white/12 bg-white/[0.075] px-3 py-3 backdrop-blur sm:min-w-0 sm:px-4"
                >
                  <Icon className="shrink-0 text-[#f07818]" size={19} aria-hidden="true" />
                  <span className="text-xs font-bold leading-5 text-white/90 sm:text-sm">
                    {fact.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href="#lead" className="btn btn-primary">
              <CalendarCheck size={19} aria-hidden="true" />
              Записаться на диагностику
            </a>
            <a href="#services" className="btn btn-dark">
              <ArrowDown size={19} aria-hidden="true" />
              Посмотреть услуги и цены
            </a>
          </div>
          <p className="mt-4 hidden max-w-xl text-sm font-medium text-white/60 sm:block">
            Перезвоним, уточним проблему и подскажем, с чего лучше начать.
          </p>
        </div>

        <div className="relative hidden lg:block">
          <div
            className="absolute -left-8 bottom-8 top-8 w-12 border-y border-l border-[#f47a1c]/50"
            aria-hidden="true"
          />
          <div className="cut-corner relative overflow-hidden border border-white/10 bg-[#1d2226] shadow-2xl">
            <Image
              src={`${publicBasePath}/images/cartime-hero-ai.png`}
              width={1586}
              height={992}
              priority
              alt="Мастер CarTime проводит диагностику автомобиля в современном автосервисе"
              className="aspect-[16/10] w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,18,20,0.14),transparent_34%),linear-gradient(180deg,transparent_46%,rgba(16,18,20,0.72))]"
              aria-hidden="true"
            />
            <div className="absolute inset-x-5 bottom-5 grid grid-cols-3 gap-2">
              <div className="border border-white/12 bg-[#101214]/82 p-3 backdrop-blur">
                <p className="text-xl font-black text-white">09-21</p>
                <p className="text-xs font-semibold text-white/62">каждый день</p>
              </div>
              <div className="border border-white/12 bg-[#101214]/82 p-3 backdrop-blur">
                <p className="text-xl font-black text-white">4,5</p>
                <p className="text-xs font-semibold text-white/62">рейтинг</p>
              </div>
              <div className="border border-white/12 bg-[#101214]/82 p-3 backdrop-blur">
                <p className="text-xl font-black text-white">10+</p>
                <p className="text-xs font-semibold text-white/62">направлений</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-5 -top-5 hidden w-64 border border-white/12 bg-[#101214]/88 p-4 shadow-2xl backdrop-blur xl:block">
            <div className="mb-3 flex items-center gap-2 text-sm font-black text-[#ff8a24]">
              <ShieldCheck size={18} aria-hidden="true" />
              контроль перед ремонтом
            </div>
            <p className="text-sm leading-6 text-white/72">
              Диагностика, объяснение причины и согласование стоимости до начала работ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
