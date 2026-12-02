import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { Background } from "@/components/background";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Vinicius Pacheco - Desenvolvedor Full Stack",
    template: "%s · Vinicius Pacheco",
  },
  description:
    "Portfolio de Vinicius Pacheco, Desenvolvedor Full Stack com foco em TypeScript, Next.js, Node.js e Python.",
  keywords: [
    "Vinicius Pacheco",
    "Full Stack",
    "Next.js",
    "TypeScript",
    "Horário Certo",
    "Tá Feito",
    "Edusense",
    "Desenvolvedor",
  ],
  authors: [{ name: "Vinicius Pacheco", url: "https://github.com/viniciusgrp" }],
  openGraph: {
    title: "Vinicius Pacheco - Desenvolvedor Full Stack",
    description:
      "Construo produtos web de ponta a ponta. TypeScript, Next.js, Node.js e Python.",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinicius Pacheco - Desenvolvedor Full Stack",
    description:
      "Construo produtos web de ponta a ponta. TypeScript, Next.js, Node.js e Python.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col">
        <Background />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
