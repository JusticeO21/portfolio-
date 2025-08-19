import type { Metadata } from "next";
import { Lato, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib";

const latoSans = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["400", "700"],
  display: "swap",
});

const roboto = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "700"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "Justice Owusu – Portfolio",
  description: "Full-stack developer specializing in React, Next.js, Node.js, and cloud solutions.",
  keywords: ["Justice Owusu", "Full-stack developer", "React", "Next.js", "Node.js", "AWS"],
  authors: [{ name: "Justice Owusu" }],
  openGraph: {
    title: "Justice Owusu – Portfolio",
    description: "Full-stack developer specializing in React, Next.js, Node.js, and cloud solutions.",
    url: "https://yourdomain.com",
    siteName: "Justice Owusu",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Justice Owusu Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@_owusudev",
    creator: "@_owusudev",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Justice Owusu",
              url: "https://yourdomain.com",
              sameAs: [
                "https://github.com/justiceowusu",
                "https://linkedin.com/in/justiceowusu",
              ],
              jobTitle: "Full-Stack Developer",
            }),
          }}
        />
      </head>
      <body className={`${roboto.className} ${latoSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
