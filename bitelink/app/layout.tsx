import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitelink — QR-меню и автоматизация заказов",
  description: "Онлайн сервис для создания QR-меню и автоматизации заказов к столу",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
