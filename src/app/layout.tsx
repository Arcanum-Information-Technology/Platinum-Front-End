import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
    title: "Platinum Hospitality Management | Culinary Excellence Across the UAE",
    description:
        "Your strategic partner in culinary excellence, delivering world-class hospitality solutions through quality, efficiency, and sustainable growth.",
};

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