import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import ChatWidget from "@/components/ChatWidget";
import Script from "next/script";
import AOSInit from "@/components/AOSInit";
import { helveticaNeue } from "@/fonts";
import { fetchGlobalData } from "@/services/global.service";

// import { WebVitals } from "@/components/web-vitals";

export const metadata: Metadata = {
  metadataBase: new URL("https://garnet.security"),
  title: "Garnet Security | Next-Gen Cyber Defense & Digital Intelligence",
  description:
    "Empower your business with Garnet Security. We provide advanced cyber security solutions, AI-powered threat intelligence, and secure digital transformation to protect your enterprise.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Garnet Security | Next-Gen Cyber Defense & Digital Intelligence",
    description:
      "Empower your business with Garnet Security. We provide advanced cyber security solutions, AI-powered threat intelligence, and secure digital transformation to protect your enterprise.",
    type: "website",
    locale: "en_IN",
    siteName: "Garnet Security",
    url: "https://garnet.security/",
    images: [
      {
        url: "",
        alt: "Garnet Security",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://garnet.security/",
  },
  keywords: [
    "Next-Gen IT Solutions",
    "Digital Transformation",
    "Custom Software Development",
    "AI-ML Solutions",
    "UI & UX Design",
    "ERP Systems",
    "Healthcare Management",
    "Real Estate Management",
    "Agile Project Management",
    "Assimilate Technologies",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch global CMS data (header + footer) at server render time
  const globalData = await fetchGlobalData();

  return (
    <html suppressHydrationWarning lang="en" className={helveticaNeue.variable}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />

        {/* End Meta Pixel Code */}
      </head>

      <body suppressHydrationWarning className={`${helveticaNeue.className} bg-background overflow-x-clip`}>
        <AOSInit />
        {/* <WebVitals /> */}
        <Header
          logoUrl={globalData?.header.logoUrl}
          logoAlt={globalData?.header.logoAlt}
          navLinks={globalData?.header.navLinks}
        />
        {children}
        {/* <ChatWidget/>  */}
        <Footer
          logoUrl={globalData?.footer.logoUrl}
          logoAlt={globalData?.footer.logoAlt}
          columns={globalData?.footer.columns}
          copyright={globalData?.footer.copyright}
          legalLinks={globalData?.footer.legalLinks}
          socialLinks={globalData?.footer.socialLinks}
        />
        <GoogleTagManager gtmId="GTM-W7V35THB" />
        <GoogleAnalytics gaId="G-88KWGE6CXP" />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W7V35THB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
      </body>
    </html>
  );
}


