import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HMI Dashboard",
  description: "High Performance HMI — Monitoramento Industrial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
