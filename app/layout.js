import { Geist, Geist_Mono, Nunito, Baloo_2 } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});
 
export const metadata = {
  title: "EduSphere – Where Learning Meets Happiness",
  description:
    "We inspire children to explore, learn, and grow in a safe, creative, and engaging environment. Programs from Playgroup to Primary School.",
  keywords: [
    "education",
    "school",
    "kids learning",
    "children programs",
    "playgroup",
    "kindergarten",
    "primary school",
  ],
  openGraph: {
    title: "EduSphere – Where Learning Meets Happiness",
    description:
      "A safe, creative, and engaging environment for young learners aged 2–10+.",
    type: "website",
    locale: "en_US",
    siteName: "EduSphere",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduSphere – Where Learning Meets Happiness",
    description: "Nurturing young minds with creative and engaging programs.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${nunito.variable} ${baloo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
          {children}
        <Footer />
        </body>
    </html>
  );
}
