import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartRoute Rwanda",
  description: "Enterprise-grade logistics and fleet-tracking system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
