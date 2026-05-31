import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jupiter Moment Europa — Șoferi TIR în Europa",
  description:
    "Recrutare șoferi profesioniști din Moldova și România pentru transport TIR în Europa. Salariu de la 3200 EUR + bonus. Aplică acum!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
