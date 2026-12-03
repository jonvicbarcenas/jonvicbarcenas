import type { Metadata } from "next";
import { Cantarell, Fira_Code } from "next/font/google";
import "./globals.css";

const uiFont = Cantarell({
  variable: "--font-ui-face",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const monoFont = Fira_Code({
  variable: "--font-mono-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jon Vic Barcenas — Junior Full-Stack Developer",
  description:
    "Portfolio of Jon Vic T. Barcenas, a BSIT student and junior full-stack developer in Cebu, Philippines, building with React, TypeScript, Java, Kotlin, and Python.",
  authors: [{ name: "Jon Vic Barcenas" }],
  openGraph: {
    title: "Jon Vic Barcenas — Junior Full-Stack Developer",
    description: "Projects, stack, and contact details for Jon Vic T. Barcenas.",
    url: "https://github.com/jonvicbarcenas",
    siteName: "Portfolio.sh",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${uiFont.variable} ${monoFont.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
