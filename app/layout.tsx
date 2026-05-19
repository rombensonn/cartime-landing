import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151719",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-[#151719] focus:shadow-lg"
        >
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
