import type { Metadata, Viewport } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { CurrencyProvider } from "@/components/ui/CurrencyProvider";
import { CartProvider } from "@/components/ui/CartProvider";
import { WishlistProvider } from "@/components/ui/WishlistProvider";
import { CookieConsent } from "@/components/sections/CookieConsent";
import { SITE } from "@/lib/site-config";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — game keys & digital codes`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Buy digital game keys for Steam, Epic, Xbox, PlayStation, Nintendo and GOG — verified codes delivered to your inbox in a minute.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#e8431e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:border-ink-2 focus:bg-gold focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <CurrencyProvider>
          <CartProvider>
            <WishlistProvider>
              <Header />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
              <CookieConsent />
            </WishlistProvider>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
