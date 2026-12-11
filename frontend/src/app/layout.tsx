import "./globals.css";
import { Press_Start_2P } from "next/font/google";
import Header from "@/components/Header";
import { themeInitScript } from "@/services/themeService";
import Script from "next/script";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body
        className={`${pixelFont.className} bg-background text-foreground mind-h-screen`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
