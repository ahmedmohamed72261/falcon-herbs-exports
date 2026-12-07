import type { Metadata } from "next";
import { Inter, Oswald, Handlee, Cairo } from "next/font/google";
import "./globals.css";
import { AppPreferencesProvider } from "@/app/providers/AppPreferencesProvider";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { NavigationProgress } from "@/components/shared/NavigationProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const handlee = Handlee({
  variable: "--font-handlee",
  subsets: ["latin"],
  weight: ["400"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Falcon Herbs Exports | Pure Global Botanical Sourcing",
  description:
    "Falcon Herbs Exports — International export partner for sun-dried Nile Valley herbs, steam-sterilized spices, optical-sorted seeds, and lab-certified botanicals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${handlee.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <AppPreferencesProvider defaultTheme="light" storagePrefix="falcon-herbs-p4">
          <NavigationProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </AppPreferencesProvider>
      </body>
    </html>
  );
}
