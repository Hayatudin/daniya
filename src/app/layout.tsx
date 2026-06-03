import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Daniya Foreign Employment Agency | Gateway to Global Careers",
  description: "Daniya Foreign Employment Agency is a licensed, premier recruitment and placement agency connecting qualified professionals with leading employers globally. Specialties include Hospitality, Healthcare, Construction, Corporate, and Domestic Services. Seamless visa and documentation processing.",
  keywords: [
    "Daniya Foreign Employment",
    "Daniya Agency",
    "Foreign Employment Agency",
    "Global Recruitment",
    "Visa Processing",
    "Job Placement Overseas",
    "Jobs in Gulf",
    "Jobs in Europe",
    "International Careers",
    "Recruitment Agency"
  ],
  authors: [{ name: "Daniya Employment Agency" }],
  creator: "Daniya Employment Agency",
  publisher: "Daniya Employment Agency",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Daniya Foreign Employment Agency | Gateway to Global Careers",
    description: "Licensed global recruitment agency bridging the gap between top worldwide employers and skilled professionals. Seamless migration and career development.",
    type: "website",
    locale: "en_US",
    siteName: "Daniya Foreign Employment",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniya Foreign Employment Agency",
    description: "Connecting talented individuals with rewarding international career opportunities with complete visa and placement support.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#fdfcfb] text-[#0b0f19] selection:bg-primary/25 selection:text-primary-hover">
        {children}
      </body>
    </html>
  );
}
