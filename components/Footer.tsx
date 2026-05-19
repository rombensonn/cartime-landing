import Link from "next/link";
import { business } from "@/data/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#151719] text-white">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.1fr_1fr] md:py-12">
        <div>
          <p className="text-2xl font-black">{business.name}</p>
          <p className="mt-2 text-white/70">{business.tagline}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60">
            {business.address}. {business.phone}. {business.workingHours}.
          </p>
          <p className="mt-4 text-sm text-white/50">© {year} CarTime</p>
        </div>
        <nav className="grid gap-3 text-sm font-semibold text-white/75 md:justify-end" aria-label="Юридические документы">
          <Link href="/privacy" className="transition hover:text-white">
            Политика обработки персональных данных
          </Link>
          <Link href="/consent" className="transition hover:text-white">
            Согласие на обработку персональных данных
          </Link>
          <Link href="/terms" className="transition hover:text-white">
            Пользовательское соглашение
          </Link>
        </nav>
      </div>
    </footer>
  );
}
