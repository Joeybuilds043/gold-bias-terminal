import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GOLD BIAS TERMINAL",
  description: "Macro-led XAUUSD bias dashboard. Data availability is shown transparently."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}