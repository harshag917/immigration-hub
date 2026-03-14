"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/", label: "Home" },
  { href: "/h1b", label: "H1B" },
  { href: "/f1-opt", label: "F1 / OPT" },
  { href: "/stem-opt", label: "STEM OPT" },
  { href: "/green-card", label: "Green Card" },
  { href: "/citizenship", label: "Citizenship" },
  { href: "/travel-alerts", label: "Travel Alerts" },
  { href: "/visa-slots", label: "🇮🇳 India Slots" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-[#112e51] sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2 font-black text-white text-lg">
          🇺�� <span>ImmigrationHub</span>
        </Link>
        <div className="hidden md:flex items-center">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`px-3 py-4 text-sm font-medium border-b-2 transition-all duration-150 ${pathname === l.href ? "border-white text-white" : "border-transparent text-gray-300 hover:text-white hover:border-gray-400"}`}>
              {l.label}
            </Link>
          ))}
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#112e51] border-t border-white/10 px-4 pb-4">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-sm font-medium mt-1 rounded ${pathname === l.href ? "bg-[#205493] text-white" : "text-gray-300 hover:text-white hover:bg-white/10"}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
