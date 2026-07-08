import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/context/ThemeContext";
import AOSProvider from "@/components/providers/AOSProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const urduFont = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "ینابیع الخیر | Online Islamic Educational System",
  description:
    "قرآن، حدیث، فقہ، عربی زبان اور اسلامی علوم کی آن لائن تعلیم۔",

  icons: {
    icon: "/favicon.png",
  },

  keywords: [
    "ینابیع الخیر",
    "Online Quran Academy",
    "Islamic Courses",
    "Quran",
    "Hadith",
    "Fiqh",
    "Arabic Language",
  ],

  authors: [
    {
      name: "ینابیع الخیر",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl">
      <body className={urduFont.className}>
        <ThemeProvider>
          <AOSProvider>
            {children}
            <WhatsAppButton />
          </AOSProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}