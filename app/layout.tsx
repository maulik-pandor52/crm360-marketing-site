import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://crm360.io").replace(/\/$/, "");

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CRM360",
  alternateName: "SalesFlow CRM",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  description:
    "CRM360 is a premium SaaS CRM for sales, HR operations, invoicing, automation, integrations, and reporting.",
  url: siteUrl,
  offers: {
    "@type": "Offer",
    price: "29",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock"
  },
  brand: {
    "@type": "Brand",
    name: "CRM360"
  }
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CRM360 | Sales, HRMS and Invoicing CRM Platform",
    template: "%s | CRM360"
  },
  description:
    "CRM360 is a premium SaaS CRM for sales, HR operations, invoicing, automation, integrations, and reporting.",
  keywords: [
    "CRM360",
    "SalesFlow CRM",
    "CRM software",
    "lead management",
    "HRMS",
    "invoicing software",
    "sales automation",
    "WhatsApp CRM",
    "GST invoicing CRM"
  ],
  authors: [{ name: "CRM360" }],
  creator: "CRM360",
  publisher: "CRM360",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png"
  },
  openGraph: {
    title: "CRM360 | One Powerful CRM for Modern Teams",
    description:
      "Manage leads, people, invoices, reporting, and automations from one premium cloud CRM.",
    url: "/",
    siteName: "CRM360",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CRM360 SaaS CRM marketing website preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM360 | Sales, HRMS and Invoicing CRM Platform",
    description: "One premium cloud CRM for sales, HRMS, invoicing, automation, and reporting.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationSchema).replace(/</g, "\\u003c")
          }}
        />
        {children}
      </body>
    </html>
  );
}

