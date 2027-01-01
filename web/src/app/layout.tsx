import React from "react";
import type { Metadata } from "next";
import { DM_Sans, Marck_Script, Newsreader } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";
import WhatsAppPopup from "@/components/WhatsAppPopup";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import SupportPopup from "@/components/SupportPopup";
import AdSenseSideRails from "@/components/AdSenseSideRails";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

const marckScript = Marck_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marck-script",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

  
export const metadata: Metadata = {
  metadataBase: new URL('https://vtuwise.in'),
  title: "VTU Notes, Previous Question Papers & Study Materials for VTU Students | vtuwise",
  description: "Get premium engineering notes, previous year question papers, syllabus, and model papers for all branches. Designed exclusively for VTU students to excel in exams.",
  keywords: ["VTU", "VTU notes", "VTU question papers", "engineering notes", "VTU syllabus", "model question papers", "vtuwise", "vtu 25 scheme notes", "vtu 22 scheme notes", "vtu code", "VTU question papers", "VTU study materials", "VTU syllabus", "engineering notes", "vtu pyq", "vtu study material", "vtu resources", "vtu student community", "vtu engineering notes", "Visvesvaraya Technological University"],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "VTUwise | Premium Engineering Resources",
    description: "Get premium engineering notes, previous year question papers, syllabus, and model papers for all branches.",
    url: 'https://vtuwise.in',
    siteName: 'VTUwise',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "VTUwise | Engineering Resources",
    description: "Get premium engineering notes, previous year question papers, syllabus, and model papers for all branches.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${marckScript.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "VTUwise",
                alternateName: ["vtuwise", "VTU Wise"],
                url: "https://vtuwise.in",
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "VTUwise",
                url: "https://vtuwise.in",
                logo: "https://vtuwise.in/favicon.png",
              },
            ]),
          }}
        />
        <meta name="theme-color" content="#4F46E5" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('hideTopBar')==='true'){document.documentElement.setAttribute('data-hide-topbar','true');}}catch(e){}`,
          }}
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="VTUwise" />
      </head>
      <body className={dmSans.className}>
        {/* AMP Auto Ads */}
        {React.createElement('amp-auto-ads', {
          type: 'adsense',
          'data-ad-client': 'ca-pub-5780720681894064',
        })}
        {/* Removed Preloader splash to keep initial content & LCP instant for search visitors */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-PFXKL7BH"
            height="0" 
            width="0" 
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Navbar />
        <main>{children}</main>
        <AdSenseSideRails />
        <WhatsAppPopup />
        <WhatsAppFloating />
        <SupportPopup />
        <Footer />
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PFXKL7BH');
          `}
        </Script>
        <Script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5780720681894064" 
          crossOrigin="anonymous" 
          strategy="lazyOnload"
        />
        <Script
          async
          src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js"
          custom-element="amp-auto-ads"
          strategy="lazyOnload"
        />
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "uu18fl0e9s");
          `}
        </Script>
        <Script id="register-sw" strategy="lazyOnload">
          {`
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.register('/sw.js').catch(function(err) {
                console.log('ServiceWorker registration failed:', err);
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
