import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alika Aluminium and Glass Works",
  description:
    "Premium aluminium windows, glass partitions, doors, facades, and installation services for residential and commercial projects.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
