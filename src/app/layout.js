import { inter } from "./fonts";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/animation/ScrollReveal";

export const metadata = {
  title: "Innsaei",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex min-h-dvh flex-col antialiased`}
      >
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
