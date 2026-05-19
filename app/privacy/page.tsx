import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных | CarTime",
  description: "Базовая политика обработки персональных данных для сайта автосервиса CarTime.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Политика обработки персональных данных">
      <p>
        Настоящая политика описывает порядок обработки персональных данных пользователей сайта
        автосервиса {business.name}. Перед публикацией сайта заполните реквизиты оператора:
        <strong> TODO: указать ИП/ООО, ИНН, ОГРН/ОГРНИП, юридический адрес и контактный email.</strong>
      </p>
      <h2>Какие данные обрабатываются</h2>
      <p>
        Через форму записи могут обрабатываться имя, телефон, марка и модель автомобиля, выбранная
        услуга, комментарий и удобное время для связи.
      </p>
      <h2>Цель обработки</h2>
      <p>
        Данные используются только для связи по заявке, предварительной консультации, записи на
        диагностику, ремонт или обслуживание автомобиля.
      </p>
      <h2>Хранение и передача</h2>
      <p>
        Данные могут передаваться сервисам отправки email, Telegram-уведомлений или CRM только для
        обработки заявки. Не добавляйте рекламную рассылку без отдельного согласия пользователя.
      </p>
      <h2>Права пользователя</h2>
      <p>
        Пользователь может запросить уточнение, блокирование или удаление своих данных, направив
        обращение оператору. TODO: указать рабочий email для таких обращений.
      </p>
      <h2>Срок действия</h2>
      <p>
        Политика действует с момента публикации на сайте и может обновляться при изменении порядка
        обработки данных.
      </p>
    </LegalPage>
  );
}

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="bg-[#f7f7f4] py-10">
      <article className="section-shell card max-w-3xl p-6 md:p-8">
        <Link href="/" className="text-sm font-black text-[#c65d0e]">
          Вернуться на главную
        </Link>
        <h1 className="mt-6 text-3xl font-black text-[#151719]">{title}</h1>
        <div className="prose-like mt-6 grid gap-5 text-[#3c4044]">{children}</div>
      </article>
    </main>
  );
}
