import { ExternalLink, Star } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";

export function Reviews() {
  return (
    <AnimatedSection id="reviews" className="section-shell scroll-mt-28 py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <SectionHeader
            eyebrow="Отзывы"
            title="Клиенты отмечают честность, скорость и внимательное отношение"
            text="Ниже — аккуратные пересказы смыслов из отзывов на Яндекс.Картах без выдуманных цитат."
          />
          <div className="industrial-panel p-5 text-white">
            <div className="flex items-center gap-2 text-[#f07818]" aria-label="Рейтинг 4,5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={22}
                  fill={index < 4 ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-4 text-5xl font-black text-white">{business.rating}</p>
            <p className="mt-1 text-white/64">
              {business.reviewCount} оценки, {business.reviewsPublished} отзывов
            </p>
            <a
              href={business.yandexMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary mt-5"
            >
              <ExternalLink size={18} aria-hidden="true" />
              Смотреть отзывы на Яндекс.Картах
            </a>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review, index) => (
            <article key={review.title} className="service-card p-5 pl-6">
              <span className="mb-4 block text-xs font-black text-[#bd5310]">
                отзыв / {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-black text-[#151719]">{review.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#666b70]">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
