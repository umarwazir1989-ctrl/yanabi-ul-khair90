import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { ThemeProvider } from "@/components/context/ThemeContext";
import "./globals.css";

const urduFont = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "ینابیع الخیر",
  description: "آن لائن اسلامی تعلیمی نظام",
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
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}