import { Geist, Geist_Mono } from "next/font/google";
import style from "./global.module.css";
import { SpinnerProvider } from "@/context/SpinnerContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rbgfinques",
  description: "La teva inmoviliaria de confiança",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} ${style.main}`}>
        <SpinnerProvider>{children}</SpinnerProvider>
      </body>
    </html>
  );
}
