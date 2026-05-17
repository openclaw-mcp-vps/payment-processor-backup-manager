import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payment Processor Backup Manager",
  description: "Automatically switch payment processors when one goes down. Never lose a sale due to payment processor downtime."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="31577605-1e65-476e-ab63-5467d1753050"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}