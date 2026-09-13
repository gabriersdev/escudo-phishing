import type {Metadata} from "next";
import {Geist, Geist_Mono, IBM_Plex_Sans, Mozilla_Text} from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
});

const mozillaText = Mozilla_Text({
  variable: "--font-mozilla-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Conecte-se a rede Wi-Fi",
  description: "Conecte-se à rede Wi-Fi de forma rápida e prática. Acesse a página, selecione a rede disponível e aproveite uma conexão mais rápida, gratuita e disponível para todos.",
};

export default function RootLayout({children}: LayoutProps<"/">) {
  return (
    <html
      lang="pt_BR"
      className={`${ibmPlexSans.variable} ${mozillaText.variable} h-full antialiased`}
    >
    <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
