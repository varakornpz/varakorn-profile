import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase : new URL("https://profile.varakorn.net"),
  title: "Varakorn Kaewmanee",
  description:
    "Second-year Computer Engineering student at Kasetsart University. I build and ship websites, Discord bots and small tools.",
  icons : {
    icon : "/varakorn_favicon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-[#0A0A0A]`}>
        {children}
      </body>
    </html>
  );
}
