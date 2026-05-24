import { Inter } from "next/font/google"
import "./globals.css"
import AuthProvider from "@/context/AuthProvider"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "react-hot-toast"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "EventHub — Premium Event Management Platform",
  description: "A premium event management experience for students and admins with beautiful UI, powerful analytics, and seamless bookings.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#040714] text-white`}>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <div className="min-h-screen flex flex-col bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.16),transparent_16%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.16),transparent_18%),linear-gradient(180deg,#02040c_0%,#060816_100%)]">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster 
              position="top-right"
              toastOptions={{
                className: "dark:bg-zinc-900 dark:text-white",
                duration: 4000,
              }}
            />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}