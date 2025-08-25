import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import ClientWrapper from "@/components/ClientWrapper";

export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"]
});

export const metadata = {
  title: "Rodrigo Rolón | Portfolio",
  description: "I am Rodrigo Rolón, a full-stack developer from Paraguay. Passionate about building innovative web and mobile applications using modern technologies like Next.js, React, Node, Tailwind, and more.",
  keywords: [
    "Rodrigo Rolón",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Tailwind",
    "Node.js",
    "Portfolio",
    "Web Development",
    "Software Engineer",
    "Paraguay"
  ],
  authors: [{ name: "Rodrigo Rolón", url: "https://yourportfolio.com" }],
  creator: "Rodrigo Rolón",
  publisher: "Rodrigo Rolón",
  themeColor: "#11001F",
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Rodrigo Rolón | Full-Stack Developer",
    description: "Portfolio of Rodrigo Rolón, full-stack developer from Paraguay. Showcasing web, mobile projects and technologies like Next.js, React, Node, Tailwind, Prisma and more.",
    url: "https://yourportfolio.com",
    siteName: "Rodrigo Rolón Portfolio",
    images: [
      {
        url: "https://yourportfolio.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rodrigo Rolón Portfolio"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodrigo Rolón | Full-Stack Developer",
    description: "Portfolio of Rodrigo Rolón, full-stack developer from Paraguay.",
    creator: "@your_twitter_handle",
    images: ["https://yourportfolio.com/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
