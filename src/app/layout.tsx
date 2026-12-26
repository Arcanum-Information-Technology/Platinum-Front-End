import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { fetchGlobalSeo, normalizeBaseUrl } from "@/lib/seo/service";

const playfair = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const globalSeo = await fetchGlobalSeo();
  const baseUrl = normalizeBaseUrl(globalSeo.baseUrl);
  return {
    metadataBase: new URL(baseUrl),
    title: globalSeo.defaultMetaTitle,
    description: globalSeo.defaultMetaDescription,
    verification: globalSeo.googleVerification
      ? { google: globalSeo.googleVerification }
      : undefined,
    openGraph: {
      type: "website",
      siteName: globalSeo.siteName,
      title: globalSeo.defaultMetaTitle,
      description: globalSeo.defaultMetaDescription,
      images: [{ url: globalSeo.defaultOgImage }],
    },
  };
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${playfair.variable} ${jakarta.variable} antialiased`}
        >
            <body className="min-h-full font-sans">{children}</body>
        </html>
    );
}