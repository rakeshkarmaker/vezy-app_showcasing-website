import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vezy — Tap. Book. Relax. | On-Demand Home Services App",
  description:
    "Book top-rated local professionals for house cleaning, electrical work, plumbing, aircon servicing, and handyman tasks in under 60 seconds.",
  icons: {
    icon: "/vezy_logo.svg",
    shortcut: "/vezy_logo.svg",
    apple: "/vezy_logo.svg",
  },
  openGraph: {
    title: "Vezy — Tap. Book. Relax.",
    description:
      "Find reliable, affordable, and professional home services at your fingertips.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakartaSans.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <CustomCursor />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#F15A24] focus:text-white focus:font-semibold focus:shadow-xl focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
