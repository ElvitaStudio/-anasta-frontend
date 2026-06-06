import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import { BottomCartFab } from "@/components/BottomCartFab";
import { Header } from "@/components/Header";
import { OutsideTelegramBanner } from "@/components/OutsideTelegramBanner";
import { PremiumLoader } from "@/components/PremiumLoader";
import { TwaInit } from "@/components/TwaInit";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANASTA LUXE BUYER — люксовый бутик · Telegram Mini App",
  description:
    "ANASTA LUXE BUYER: частный люксовый бутик, оригинальные Дома, консьерж и оформление в Telegram Mini App.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#040506",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const host = headers().get("host") || "";
  const isMiniAppHost = host === "app.anasta.best" || host.startsWith("app.");

  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col">
        <PremiumLoader />
        {isMiniAppHost ? <TwaInit /> : null}
        {isMiniAppHost ? <OutsideTelegramBanner /> : null}
        <Suspense
          fallback={
            <div className="h-14 border-b border-lux-gold/15 bg-lux-bg/90 backdrop-blur-md" />
          }
        >
          <Header />
        </Suspense>
        <div className="flex-1 pb-20 lg:pb-0">{children}</div>
        <BottomCartFab />
        <footer className="border-t border-lux-border/80 bg-lux-bg/50 py-8 text-center backdrop-blur-sm lg:py-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.42em] text-lux-muted">
            ANASTA
          </p>
          <p className="mt-1 font-display text-xs tracking-[0.22em] text-lux-gold/90">
            LUXE BUYER
          </p>
          <p className="mt-2 text-[11px] text-lux-muted">
            Частный люксовый бутик · оригинальные изделия · Telegram Mini App
          </p>
        </footer>
      </body>
    </html>
  );
}
