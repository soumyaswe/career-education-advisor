import type React from "react"
import localFont from "next/font/local"
import { AuthProvider } from "@/components/auth-provider"
import "./globals.css"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  display: "swap",
})

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata = {
  title: "CareerCompass - Your Personalized Career & Education Advisor",
  description:
    "Get personalized career guidance, course recommendations, and college information to make informed decisions about your future.",
  keywords: ["career", "education", "advisor", "guidance", "college", "course"],
  authors: [{ name: "CareerCompass Team" }],
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
