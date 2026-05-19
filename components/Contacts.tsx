import { CreditCard, ExternalLink, MapPin, MessageCircle, Phone, Route } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";
import { business } from "@/data/business";

export function Contacts() {
  return (
    <AnimatedSection id="contacts" className="section-shell scroll-mt-28 py-16 md:py-24">
      <SectionHeader
        eyebrow="Контакты"
        title="Контакты CarTime"
        text="Автосервис находится в Химках на улице Пожарского. Можно заранее позвонить, написать в WhatsApp или построить маршрут в Яндекс.Картах."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="industrial-panel p-5 text-white md:p-6">
          <div className="grid gap-5">
            <ContactLine icon={MapPin} label="Адрес" value={business.address} />
            <ContactLine icon={Phone} label="Телефон" value={business.phone} href={business.phoneHref} />
            <ContactLine icon={Route} label="График" value={business.workingHours} />
            <ContactLine icon={CreditCard} label="Оплата" value={business.payments.join(", ")} />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={business.phoneHref} className="btn btn-primary">
              <Phone size={18} aria-hidden="true" />
              Позвонить
            </a>
            <a href={business.routeUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Route size={18} aria-hidden="true" />
              Построить маршрут
            </a>
            <a href={business.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <MessageCircle size={18} aria-hidden="true" />
              Написать в WhatsApp
            </a>
            <a href={business.yandexMapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <ExternalLink size={18} aria-hidden="true" />
              Яндекс.Карты
            </a>
          </div>
        </div>

        <div className="overflow-hidden border border-[#111315] bg-[#151719] shadow-[0_24px_64px_rgba(20,20,20,0.16)]">
          <div className="aspect-[4/3] min-h-[320px] w-full">
            <iframe
              title="Карта проезда к автосервису CarTime"
              src="https://yandex.ru/map-widget/v1/?ll=37.412946%2C55.897453&z=15&text=%D0%A5%D0%B8%D0%BC%D0%BA%D0%B8%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9F%D0%BE%D0%B6%D0%B0%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%20%D1%8122"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <Icon className="mt-1 shrink-0 text-[#f47a1c]" size={22} aria-hidden="true" />
      <span>
        <span className="block text-sm font-black uppercase text-white/50">{label}</span>
        <span className="mt-1 block text-lg font-black text-white">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="flex gap-3 p-2 transition hover:bg-white/8">
        {content}
      </a>
    );
  }

  return <div className="flex gap-3 p-2">{content}</div>;
}
