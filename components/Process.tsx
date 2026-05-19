import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";

const steps = [
  {
    title: "Вы оставляете заявку",
    text: "Указываете проблему, марку автомобиля и удобное время.",
  },
  {
    title: "Мастер уточняет детали",
    text: "Связываемся с вами, задаём несколько вопросов и подбираем подходящее время.",
  },
  {
    title: "Проводим диагностику",
    text: "Проверяем автомобиль, находим причину неисправности и объясняем, что нужно сделать.",
  },
  {
    title: "Согласуем стоимость",
    text: "Обсуждаем работы, сроки и запчасти до начала ремонта.",
  },
  {
    title: "Выполняем работы",
    text: "Ремонтируем автомобиль и проверяем результат.",
  },
  {
    title: "Вы забираете машину",
    text: "Показываем выполненные работы и отвечаем на вопросы.",
  },
];

export function Process() {
  return (
    <AnimatedSection
      id="process"
      className="scroll-mt-28 bg-[#111315] py-16 text-white md:py-24"
    >
      <div className="section-shell">
        <SectionHeader
          eyebrow="Понятный процесс"
          title="Как всё проходит — от заявки до выдачи авто"
          text="Так проще заранее понимать этапы, сроки и момент согласования стоимости."
          light
        />
        <div className="relative grid gap-4 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-32px)] before:w-px before:bg-white/12 md:grid-cols-2 md:before:block lg:grid-cols-6 lg:before:left-0 lg:before:right-0 lg:before:top-8 lg:before:h-px lg:before:w-auto">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative border border-white/12 bg-white/[0.055] p-5 backdrop-blur transition hover:bg-white/[0.085]"
            >
              <p className="mb-5 flex h-11 w-11 items-center justify-center bg-[#f47a1c] text-lg font-black text-white shadow-[0_0_0_8px_#111315]">
                {index + 1}
              </p>
              <h3 className="text-lg font-black lg:text-base xl:text-lg">{step.title}</h3>
              <p className="mt-3 text-white/70">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
