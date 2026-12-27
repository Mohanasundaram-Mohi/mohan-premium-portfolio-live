
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohanasundaram Selvaraj | BI & Data Analytics Leader",
  description:
    "Professional portfolio of Mohanasundaram Selvaraj — Power BI, Microsoft Fabric, Data Engineering, Python Automation, Risk & Controls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
