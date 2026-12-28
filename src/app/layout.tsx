
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "./components/Navbar/NavbarWrapper";
import Footer from "./components/Footer/Footer";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GreenBasket",
  description: "Fresh groceries at your doorstep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[#FAF9F2] text-[#263D2F] transition-colors duration-300 dark:bg-[#111C14] dark:text-white">
        <NavbarWrapper />

        <main className="mx-auto min-h-screen max-w-7xl px-5 py-6 lg:px-8">
          {children}
        </main>

        <Footer />

        <ToastContainer />
      </body>
    </html>
  );
}
