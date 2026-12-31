import type {
  Metadata,
  Viewport,
} from "next";

import "./globals.css";

import { SOCIAL_LINKS } from "@/lib/social";

import {
  Footer,
} from "@/components/layout/Footer";

import {
  Header,
} from "@/components/layout/Header";

import {
  VeeAssistant,
} from "@/components/vee/VeeAssistant";

import {
  RegisterServiceWorker,
} from "@/components/pwa/RegisterServiceWorker";


const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://venuvella.com";


export const viewport: Viewport = {
  themeColor: "#070c29",
  width: "device-width",
  initialScale: 1,
};


export const metadata: Metadata = {
  metadataBase:
    new URL(
      siteUrl
    ),

  title: {
    default:
      "Venuvella — Discover what’s worth having.",

    template:
      "%s | Venuvella",
  },

  description:
    "Thoughtful recommendations across beauty, home, fitness and style — edited to help you discover what is worth having.",

  applicationName:
    "Venuvella",

  appleWebApp: {
    capable: true,
    title: "Venuvella",
    statusBarStyle: "default",
  },

  category:
    "lifestyle",

  creator:
    "Venuvella",

  publisher:
    "Venuvella",

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },

      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],

    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type:
      "website",

    siteName:
      "Venuvella",

    title:
      "Venuvella — Discover what’s worth having.",

    description:
      "Thoughtful recommendations across beauty, home, fitness and style — edited to help you discover what is worth having.",

    images: [
      {
        url:
          "/og-default.jpg",

        width:
          1200,

        height:
          630,

        alt:
          "Venuvella editorial lifestyle discovery",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Venuvella — Discover what’s worth having.",

    description:
      "Thoughtful recommendations across beauty, home, fitness and style — edited to help you discover what is worth having.",

    images: [
      "/og-default.jpg",
    ],
  },

  robots: {
    index:
      true,

    follow:
      true,

    googleBot: {
      index:
        true,

      follow:
        true,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,

      "max-video-preview":
        -1,
    },
  },
};


const organizationStructuredData = {
  "@context":
    "https://schema.org",

  "@type":
    "Organization",

  name:
    "Venuvella",

  url:
    siteUrl,

  logo:
    new URL(
      "/logo-profile.png",
      siteUrl
    ).toString(),

  sameAs: SOCIAL_LINKS.map(
    (link) => link.href
  ),
};


const websiteStructuredData = {
  "@context":
    "https://schema.org",

  "@type":
    "WebSite",

  name:
    "Venuvella",

  url:
    siteUrl,

  description:
    "Thoughtful recommendations across beauty, home, fitness and style.",
};


// Impact (impact.com) tracking tag from the Adidas affiliate program.
// It is placed directly in the page <head> so Impact can verify the site.
const impactTagUrl =
  "https://utt.impactcdn.com/P-A7942752-13ff-4cfa-9050-cac29421adb61.js";

const impactSnippet =
  "(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('" +
  impactTagUrl +
  "','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');";


export default function RootLayout({
  children,
}: Readonly<{
  children:
    React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Google AdSense: site verification and ad code */}
        <meta
          name="google-adsense-account"
          content="ca-pub-7399782297718587"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7399782297718587"
          crossOrigin="anonymous"
        />

        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: impactSnippet,
          }}
        />
      </head>

      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify([
                organizationStructuredData,
                websiteStructuredData,
              ]).replace(
                /</g,
                "\\u003c"
              ),
          }}
        />

        <Header />

        {children}

        <Footer />

        <VeeAssistant />

        <RegisterServiceWorker />
      </body>
    </html>
  );
}
