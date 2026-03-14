import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "US Immigration Hub - Latest Updates 2026",
  description: "Real-time US immigration updates for H1B, F1, OPT, STEM OPT, Green Card, and Citizenship",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white min-h-screen`}>
        <Navbar />
        <main>{children}</main>
        <footer className="bg-[#0a1628] text-white py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
              <div>
                <p className="text-xl font-black mb-3">🇺🇸 ImmigrationHub</p>
                <p className="text-gray-400 text-sm leading-relaxed">Your trusted source for US immigration news, guides, and tools.</p>
              </div>
              <div>
                <p className="font-bold mb-3 text-gray-300">Work Visas</p>
                <div className="space-y-2">
                  {[{href:"/h1b",label:"H1B Visa"},{href:"/stem-opt",label:"STEM OPT"}].map(l=>(
                    <a key={l.href} href={l.href} className="block text-gray-500 hover:text-white text-sm transition-colors">{l.label}</a>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold mb-3 text-gray-300">Student Visas</p>
                <div className="space-y-2">
                  {[{href:"/f1-opt",label:"F1 / OPT"},{href:"/stem-opt",label:"STEM OPT Extension"}].map(l=>(
                    <a key={l.href} href={l.href} className="block text-gray-500 hover:text-white text-sm transition-colors">{l.label}</a>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold mb-3 text-gray-300">Permanent Residence</p>
                <div className="space-y-2">
                  {[{href:"/green-card",label:"Green Card"},{href:"/citizenship",label:"Citizenship"},{href:"/visa-slots",label:"🇮🇳 India Slots"}].map(l=>(
                    <a key={l.href} href={l.href} className="block text-gray-500 hover:text-white text-sm transition-colors">{l.label}</a>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-xs">© 2026 ImmigrationHub. For informational purposes only. Not legal advice.</p>
              <p className="text-gray-600 text-xs">Always consult a licensed immigration attorney for your specific case.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
