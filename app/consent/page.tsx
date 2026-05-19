import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных | CarTime",
  description: "Согласие пользователя на обработку персональных данных для записи в CarTime.",
};

export default function ConsentPage() {
  return (
    <main className="bg-[#f7f7f4] py-10">
      <article className="section-shell card max-w-3xl p-6 md:p-8">
        <Link href="/" className="text-sm font-black text-[#c65d0e]">
          Вернуться на главную
        </Link>
        <h1 className="mt-6 text-3xl font-black text-[#151719]">
          Согласие на обработку персональных данных
        </h1>
        <div className="mt-6 grid gap-5 text-[#3c4044]">
          <p>
            Заполняя форму на сайте {business.name}, пользователь даёт согласие на обработку своих
            персональных данных оператором. <strong>TODO: указать полные реквизиты оператора.</strong>
          </p>
          <p>
            Согласие распространяется на имя, телефон, сведения об автомобиле, выбранную услугу,
            комментарий и удобное время для связи.
          </p>
          <p>
            Цель обработки — связь по заявке, консультация, запись на диагностику, ремонт,
            шиномонтаж или другое обслуживание автомобиля.
          </p>
          <p>
            Согласие действует до достижения цели обработки или до отзыва согласия пользователем.
            TODO: указать email или иной канал для отзыва согласия.
          </p>
        </div>
      </article>
    </main>
  );
}
