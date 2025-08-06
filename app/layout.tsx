import type React from "react"
import type { Metadata } from "next"
import { Public_Sans } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
})

export const metadata: Metadata = {
  title: "FinTrack - Wallet Ledger Dashboard",
  description: "A comprehensive financial dashboard for tracking transactions and managing your wallet ledger.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${publicSans.variable} font-public-sans`}>
        <div className="h-screen flex flex-col">
          <Header />
          <div className="flex flex-1 overflow-hidden">
            <div className="hidden md:block">
              <Sidebar />
            </div>
            <main className="flex-1 overflow-auto bg-white">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
