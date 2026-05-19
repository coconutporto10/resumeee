import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Katyani Home | Premium Paying Guest Accommodation",
  description:
    "Experience comfortable, safe, and affordable paying guest accommodation for students and working professionals. Premium amenities, homely food, and a vibrant community await you.",
  keywords: [
    "PG accommodation",
    "paying guest",
    "student housing",
    "working professional housing",
    "hostel",
    "coliving",
    "India",
  ],
  authors: [{ name: "Katyani Home" }],
  openGraph: {
    title: "Katyani Home | Premium Paying Guest Accommodation",
    description:
      "Experience comfortable, safe, and affordable paying guest accommodation for students and working professionals.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6b2d3c" },
    { media: "(prefers-color-scheme: dark)", color: "#2a1a1e" },
  ],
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
    <html lang="en" suppressHydrationWarning className="bg-background">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
