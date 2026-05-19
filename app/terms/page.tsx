import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Пользовательское соглашение | CarTime",
  description: "Базовое пользовательское соглашение сайта автосервиса CarTime.",
};

export default function TermsPage() {
  return (
    <main className="bg-[#f7f7f4] py-10">
      <article className="section-shell card max-w-3xl p-6 md:p-8">
        <Link href="/" className="text-sm font-black text-[#c65d0e]">
          Вернуться на главную
        </Link>
        <h1 className="mt-6 text-3xl font-black text-[#151719]">Пользовательское соглашение</h1>
        <div className="mt-6 grid gap-5 text-[#3c4044]">
          <p>
            Сайт {business.name} предназначен для информирования пользователей об услугах
            автосервиса и приёма заявок на обратную связь. TODO: указать реквизиты владельца сайта.
          </p>
          <p>
            Информация о ценах носит справочный характер. Итоговая стоимость зависит от марки
            автомобиля, состояния узлов, сложности работ и стоимости запчастей. Перед началом
            ремонта стоимость согласуется.
          </p>
          <p>
            Отправка заявки не является гарантией немедленного приёма автомобиля. Время записи
            уточняется сотрудником сервиса при обратной связи.
          </p>
          <p>
            Пользователь обязуется указывать корректные контактные данные и не использовать форму
            для спама или передачи заведомо недостоверной информации.
          </p>
        </div>
      </article>
    </main>
  );
}
