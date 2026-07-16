import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tuo Chen — Academic Homepage",
  description: "Academic homepage of Tuo Chen, Ph.D. candidate at Southeast University.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
