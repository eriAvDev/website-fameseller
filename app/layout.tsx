import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "FameSeller | Zhvillo praninë tënde online",
  description:
    "Zbulo shërbime dhe zgjidhje për praninë tënde në rrjetet sociale me FameSeller.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}