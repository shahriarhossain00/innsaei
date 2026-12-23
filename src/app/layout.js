import { inter } from "./fonts";
import "./globals.css";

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
      </body>
    </html>
  );
}
