import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antonio Blázquez Jiménez — Desarrollador Full-Stack & .NET",
  description:
    "Portfolio profesional de Antonio Blázquez Jiménez. Experiencia en .NET, React, Vue.js, TypeScript, Laravel, WebSockets y Docker en Salamanca.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-theme="dark" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
