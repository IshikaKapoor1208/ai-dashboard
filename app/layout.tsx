import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terminal AI Dashboard",
  description: "Modern AI dashboard for shipment intelligence and performance monitoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
