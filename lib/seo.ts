import type { Metadata } from "next";
import { business } from "@/data/business";
import { mainServices } from "@/data/services";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://cartime-himki.ru").replace(/\/$/, "");

const heroImageUrl = `${siteUrl}/images/cartime-hero-ai.png`;
const faviconUrl = `${siteUrl}/icons/favicon.svg`;

export const defaultTitle =
  "CarTime — автосервис в Химках | Диагностика, ремонт авто и шиномонтаж";

export const defaultDescription =
  "Автосервис CarTime в Химках: диагностика автомобиля от 1000 ₽, ремонт ходовой, электрика, замена масла, сход-развал, шиномонтаж и проверка авто перед покупкой. Работаем ежедневно с 09:00 до 21:00.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: business.name,
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: heroImageUrl,
        width: 1200,
        height: 630,
        alt: "Автосервис CarTime в Химках",
      },
    ],
  },
  icons: {
    icon: faviconUrl,
  },
};

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: business.name,
    image: heroImageUrl,
    url: siteUrl,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      addressRegion: business.region,
      addressLocality: business.city,
      streetAddress: business.streetAddress,
      addressCountry: "RU",
    },
    openingHours: business.openingHoursSchema,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.ratingValue,
      reviewCount: business.reviewCount,
    },
    priceRange: business.priceRange,
    areaServed: ["Химки", "Московская область"],
    makesOffer: mainServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        serviceType: service.category,
      },
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "RUB",
        description: service.price,
      },
    })),
    sameAs: [business.yandexMapsUrl],
  };
}
