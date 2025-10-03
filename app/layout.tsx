import type { Metadata } from "next";
import { Audiowide } from "next/font/google";
import "./globals.css";
import {HeaderComponent} from "@/components/header-component";

const audiowide = Audiowide({
  variable: "--font-audiowide",
  weight: ["400"]
});

export const metadata: Metadata = {
  title: "Avengers Assemble",
  description: "Engineered by Muba(mubacode@gmail.com)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${audiowide.variable} antialiased`}
      >
        {/*<HeaderComponent />*/}
        {children}
      </body>
    </html>
  );
}
