import type React from "react"

import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ClientLayout } from "./client-layout"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// Added metadata generation in a separate component
export async function generateMetadata() {
  return {
    title: "OnlineKhabar - Latest News & Updates",
    description: "Your trusted source for breaking news, business updates, sports, entertainment, and more.",
    generator: "v0.app",
    openGraph: {
      title: "OnlineKhabar - Latest News & Updates",
      description: "Your trusted source for breaking news, business updates, sports, entertainment, and more.",
      type: "website",
    },
    icons: {
      icon: [
        {
          url: "/icon-light-32x32.png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/icon-dark-32x32.png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon.svg",
          type: "image/svg+xml",
        },
      ],
      apple: "/apple-icon.png",
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#2d1b4e" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
