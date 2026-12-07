import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const arabicSans = IBM_Plex_Sans_Arabic({
    variable: "--font-arabic",
    subsets: ["arabic", "latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "ELARABY — Youssef Ehab | Front-end Development & Visual Design",
    description:
        "I DESIGN. I BUILD. I MAKE IDEAS REAL. Portfolio of Youssef Ehab (ELARABY), focusing on responsive web interfaces, visual design, interactive digital tools, and Python security tools.",
    openGraph: {
        title: "ELARABY — Youssef Ehab",
        description:
            "I DESIGN. I BUILD. I MAKE IDEAS REAL. Responsive web interfaces, visual design, interactive digital tools, and Python security tools.",
        type: "website",
        locale: "en_US",
        siteName: "ELARABY",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('elaraby-theme');
    var isDark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    var lang = localStorage.getItem('elaraby-lang');
    if (lang === 'ar' || lang === 'ru' || lang === 'es' || lang === 'en') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body className={`${geistSans.variable} ${geistMono.variable} ${arabicSans.variable} antialiased`}>
                <LanguageProvider><ThemeProvider>{children}</ThemeProvider></LanguageProvider>
            </body>
        </html>
    );
}