import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import SideNavbar from "@/components/SideNavbar";
import { CustomCursor } from "@/components/ui/custom-cursor";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AI Liability",
  description: "A school project exploring the legal and ethical landscape of AI liability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <CustomCursor cursorType="arrow-pointer" color="#6b8cba" size={20} />
        <SideNavbar />
        {/* pl-20 = 80px to offset collapsed sidebar */}
        <main className="flex-1 pl-20">{children}</main>
      </body>
    </html>
  );
}
