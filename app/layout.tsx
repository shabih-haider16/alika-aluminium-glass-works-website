import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alika Aluminium and Glass Works",
  description:
    "Premium aluminium windows, glass partitions, doors, facades, and installation services for residential and commercial projects.",
  icons: {
    icon: "/assets/alika-logo.png",
    shortcut: "/assets/alika-logo.png",
    apple: "/assets/alika-logo.png",
  },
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
