import type { Metadata } from "next";
import { Lato, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib";
import { Analytics } from "@vercel/analytics/next";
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
  title: "Justice Owusu",
  description:
    "Full-stack developer specializing in React, Next.js, Node.js, and cloud solutions.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      {
        url: "/android-chrome-192x192.png",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Justice Owusu",
    "Full-stack developer",
    "React",
    "Next.js",
    "Node.js",
    "AWS",
  ],
  authors: [{ name: "Justice Owusu" }],
  openGraph: {
    title: "Justice Owusu – software developer",
    description:
      "Full-stack developer specializing in React, Next.js, Node.js, and cloud solutions.",
    url: "justiceowusu.com",
    siteName: "Justice Owusu",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Justice Owusu",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@_owusudev",
    creator: "@_owusudev",
  },
  alternates: {
    canonical: "https://justiceowusu.com",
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
              url: "justiceowusu.com",
              sameAs: [
                "https://github.com/justiceowusu",
                "https://linkedin.com/in/justice-owusu-43a0a1299",
              ],
              jobTitle: "Full-Stack Developer",
              worksFor: {
                "@type": "Organization",
                name: "AmaliTech",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Kwame Nkrumah University of Science and Technology",
              },
              knowsAbout: [
                "JavaScript",
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "AWS",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kuamsi",
                addressCountry: "Ghana",
              },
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
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
