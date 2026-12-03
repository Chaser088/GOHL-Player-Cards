import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOHL Player Cards",
  description: "Percentile player cards for the 2026-27 GOHL season",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
