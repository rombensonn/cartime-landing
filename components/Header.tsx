"use client";

import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { business, navItems } from "@/data/business";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f1eee6]/92 backdrop-blur-xl">
        <div className="section-shell flex min-h-20 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3" aria-label="CarTime, наверх">
            <span className="cut-corner flex h-11 w-11 items-center justify-center bg-[#111315] text-lg font-black text-white shadow-[inset_0_-3px_0_rgba(244,122,28,0.55)]">
              CT
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-black text-[#151719]">{business.name}</span>
              <span className="block text-sm font-semibold text-[#666b70]">{business.tagline}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-bold text-[#3c4044] transition hover:bg-[#fbfaf6] hover:text-[#bd5310]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={business.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-black text-[#151719] transition hover:bg-[#fbfaf6]"
            >
              <Phone size={18} aria-hidden="true" />
              {business.phone}
            </a>
            <a href="#lead" className="btn btn-primary">
              <CalendarCheck size={18} aria-hidden="true" />
              Записаться
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={business.phoneHref}
              aria-label="Позвонить в CarTime"
              className="flex h-11 w-11 items-center justify-center rounded-md bg-[#fbfaf6] text-[#151719] shadow-sm"
            >
              <Phone size={20} aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-md bg-[#111315] text-white"
            >
              {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <div className="border-t border-black/10 bg-[#f1eee6] md:hidden">
            <nav className="section-shell grid gap-2 py-4" aria-label="Мобильная навигация">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-md bg-[#fbfaf6] px-4 py-3 font-bold text-[#151719]"
                >
                  {item.label}
                </a>
              ))}
              <a href="#lead" onClick={closeMenu} className="btn btn-primary mt-2">
                <CalendarCheck size={18} aria-hidden="true" />
                Записаться в CarTime
              </a>
            </nav>
          </div>
        ) : null}
      </header>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-[#fbfaf6]/95 px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_rgba(22,22,22,0.14)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a href={business.phoneHref} className="btn btn-secondary">
            <Phone size={18} aria-hidden="true" />
            Позвонить
          </a>
          <a href="#lead" className="btn btn-primary">
            <CalendarCheck size={18} aria-hidden="true" />
            Записаться
          </a>
        </div>
      </div>
    </>
  );
}
