import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sin-Blog",
  description: "Share anything - no restriction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="text-white p-5">{children}</body>
    </html>
  );
}
