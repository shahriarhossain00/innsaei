import { Inter, Libre_Baskerville, Figtree } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const libreBaskervilleRegular = Libre_Baskerville({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  display: "swap",
});

export const libreBaskervilleSemiBold = Libre_Baskerville({
  subsets: ["latin"],
  weight: "600",
  style: "normal",
  display: "swap",
});

export const figtree = Figtree({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});
