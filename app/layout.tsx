import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://charukhesh.github.io"),
  title: "Charukhesh B R",
  description: "I’m Charukhesh, a student at IIT Madras working on robot learning, control and drones.",
  keywords: [
    "Charukhesh",
    "Charukhesh B R",
    "Charukhesh IIT Madras",
    "Charukhesh Rakesh",
    "Machine Learning",
    "Robotics",
    "SUAS IITM"
  ],
  verification: {
    google: "kqIvk6ZgSmfjGbzXXXO4uIHjmE4uIiHOXpuIpTpCGfA",
  },
  openGraph: {
    title: "Charukhesh B R",
    description: "I’m Charukhesh, a student at IIT Madras working on robot learning, control and drones.",
    url: "https://charukhesh.github.io",
    siteName: "Charukhesh B R",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
