"use client";

import { Loader2, Send } from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import { business } from "@/data/business";
import { serviceOptions } from "@/data/services";

type FormState = {
  name: string;
  phone: string;
  car: string;
  service: (typeof serviceOptions)[number] | "";
  comment: string;
  preferredTime: string;
  consent: boolean;
  website: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  car: "",
  service: "",
  comment: "",
  preferredTime: "",
  consent: false,
  website: "",
};

type FieldErrors = Partial<Record<keyof FormState | "form", string>>;

const leadMode = process.env.NEXT_PUBLIC_LEAD_MODE;

function buildWhatsAppLeadUrl(form: FormState, source: string) {
  const text = [
    "Здравствуйте, хочу записаться в CarTime.",
    `Имя: ${form.name}`,
    `Телефон: ${form.phone}`,
    `Автомобиль: ${form.car}`,
    `Услуга: ${form.service}`,
    `Удобное время: ${form.preferredTime}`,
    form.comment ? `Комментарий: ${form.comment}` : "",
    `Источник: ${source}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/79854563300?text=${encodeURIComponent(text)}`;
}

function formatRussianPhone(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  const normalized = digits.startsWith("7") ? digits : `7${digits}`;
  const part = normalized.slice(1);
  const area = part.slice(0, 3);
  const first = part.slice(3, 6);
  const second = part.slice(6, 8);
  const third = part.slice(8, 10);

  let result = "+7";
  if (area) result += ` (${area}`;
  if (area.length === 3) result += ")";
  if (first) result += ` ${first}`;
  if (second) result += `-${second}`;
  if (third) result += `-${third}`;
  return result;
}

export function LeadForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const isBusy = status === "loading";
  const source = useMemo(() => "landing-main-form", []);

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
    if (status !== "idle") {
      setStatus("idle");
    }
  }

  function validateClient() {
    const nextErrors: FieldErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = "Укажите имя";
    if (!/^(\+7|8)\s*\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/.test(form.phone)) {
      nextErrors.phone = "Укажите телефон в российском формате";
    }
    if (form.car.trim().length < 2) nextErrors.car = "Укажите марку и модель";
    if (!form.service) nextErrors.service = "Выберите услугу";
    if (form.preferredTime.trim().length < 2) {
      nextErrors.preferredTime = "Укажите удобное время для связи";
    }
    if (!form.consent) nextErrors.consent = "Нужно согласие на обработку персональных данных";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateClient()) return;

    setStatus("loading");

    if (leadMode === "whatsapp") {
      window.open(buildWhatsAppLeadUrl(form, source), "_blank", "noopener,noreferrer");
      setForm(initialState);
      setErrors({});
      setStatus("success");
      return;
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data?.fields) {
          setErrors(data.fields);
        } else {
          setErrors({ form: "Не удалось отправить заявку. Позвоните в сервис или попробуйте позже." });
        }
        setStatus("error");
        return;
      }

      setForm(initialState);
      setErrors({});
      setStatus("success");
    } catch {
      setErrors({ form: "Не удалось отправить заявку. Проверьте соединение или позвоните в сервис." });
      setStatus("error");
    }
  }

  return (
    <section id="lead" className="scroll-mt-28 bg-[#fbfaf6] py-16 md:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="industrial-panel p-6 text-white md:p-8">
          <p className="eyebrow mb-4">Онлайн-запись</p>
          <h2 className="text-balance text-3xl font-black leading-tight text-white md:text-4xl">
            Запишитесь в CarTime
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Напишите, что происходит с автомобилем. Мы свяжемся, уточним детали и подскажем, с
            чего лучше начать.
          </p>
          <div className="mt-6 border border-white/12 bg-white/8 p-5">
            <p className="font-black text-white">Что помогает быстрее сориентироваться</p>
            <ul className="mt-3 grid gap-2 text-sm text-white/66">
              <li>Марка, модель и год автомобиля.</li>
              <li>Когда появилась проблема и как она проявляется.</li>
              <li>Есть ли ошибки на панели или срочность по времени.</li>
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 border border-[#d8d1c3] bg-[#f1eee6] p-5 shadow-[0_24px_70px_rgba(20,20,20,0.12)] md:p-6"
          noValidate
        >
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
            className="absolute left-[-9999px]"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Field id="name" label="Имя" error={errors.name} required>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className="field-control"
              />
            </Field>

            <Field id="phone" label="Телефон" error={errors.phone} required>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (___) ___-__-__"
                value={form.phone}
                onChange={(event) => updateField("phone", formatRussianPhone(event.target.value))}
                className="field-control"
              />
            </Field>
          </div>

          <Field id="car" label="Марка и модель автомобиля" error={errors.car} required>
            <input
              id="car"
              name="car"
              type="text"
              value={form.car}
              onChange={(event) => updateField("car", event.target.value)}
              className="field-control"
            />
          </Field>

          <div className="grid gap-4 md:grid-cols-2">
            <Field id="service" label="Что нужно сделать?" error={errors.service} required>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={(event) =>
                  updateField("service", event.target.value as FormState["service"])
                }
                className="field-control"
              >
                <option value="">Выберите услугу</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="preferredTime" label="Удобное время для связи" error={errors.preferredTime} required>
              <input
                id="preferredTime"
                name="preferredTime"
                type="text"
                value={form.preferredTime}
                onChange={(event) => updateField("preferredTime", event.target.value)}
                placeholder="Например, сегодня после 15:00"
                className="field-control"
              />
            </Field>
          </div>

          <Field id="comment" label="Комментарий" error={errors.comment}>
            <textarea
              id="comment"
              name="comment"
              rows={4}
              value={form.comment}
              onChange={(event) => updateField("comment", event.target.value)}
              className="field-control resize-y"
            />
          </Field>

          <label className="flex gap-3 border border-[#d8d1c3] bg-[#fbfaf6] p-4 text-sm text-[#3c4044]">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(event) => updateField("consent", event.target.checked)}
              className="mt-1 h-5 w-5 accent-[#f07818]"
            />
            <span>
              Я согласен на обработку персональных данных. Нажимая кнопку, вы соглашаетесь на
              обработку персональных данных. Мы используем данные только для связи по вашей заявке.
            </span>
          </label>
          {errors.consent ? <p className="text-sm font-semibold text-[#b42318]">{errors.consent}</p> : null}

          {errors.form ? (
            <p className="rounded-lg border border-[#f3b1a9] bg-[#fff3f0] p-3 text-sm font-semibold text-[#b42318]">
              {errors.form}
            </p>
          ) : null}
          {status === "success" ? (
            <p className="rounded-lg border border-[#9bd3b7] bg-[#eefbf3] p-3 text-sm font-semibold text-[#126b45]">
              {leadMode === "whatsapp"
                ? `Откроется WhatsApp для отправки заявки. Если окно не открылось, напишите или позвоните: ${business.phone}.`
                : "Заявка отправлена. Мы свяжемся с вами, чтобы уточнить детали и время."}
            </p>
          ) : null}

          <button type="submit" disabled={isBusy} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70">
            {isBusy ? (
              <Loader2 className="animate-spin" size={18} aria-hidden="true" />
            ) : (
              <Send size={18} aria-hidden="true" />
            )}
            {isBusy ? "Отправляем..." : "Записаться на сервис"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  required = false,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-black text-[#151719]">
        {label}
        {required ? <span className="text-[#c65d0e]"> *</span> : null}
      </label>
      {children}
      {error ? <p className="mt-2 text-sm font-semibold text-[#b42318]">{error}</p> : null}
    </div>
  );
}
