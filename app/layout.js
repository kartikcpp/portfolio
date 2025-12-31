import { Libre_Baskerville, Courier_Prime } from "next/font/google";
import Nav from "./components/Nav";
import "./globals.css";

const serifFont = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
});

const monoFont = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Kartik Saini | Deep Learning Engineer",
  description: "Portfolio of Kartik Saini - Deep Learning, Computer Vision, & Generative AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${serifFont.variable} ${monoFont.variable}`}>
        <div className="film-grain" />
        <Nav />
        {children}
      </body>
    </html>
  );
}
