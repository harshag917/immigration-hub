import Link from "next/link"
import { ArrowRight, Clock, TrendingUp, AlertTriangle, CheckCircle, Globe, Shield, BookOpen, Plane } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* HERO */}
      <div className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0a1628]">
        <img
          src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1800&q=90"
          alt="USA"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#0a1628]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-blue-400"></span>
              <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">US Immigration Hub</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Your Path to<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                America
              </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Real-time updates, step-by-step guides, and tools for H1B, F1, OPT, Green Card, Citizenship and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/h1b" className="group flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30">
                Explore Visas <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/visa-slots" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300">
                🇮🇳 India Slots
              </Link>
            </div>
          </div>
        </div>

        {/* Floating stats */}
        <div className="absolute bottom-10 left-0 right-0 z-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "H1B FY2026", value: "Closed", sub: "Cap reached", color: "text-red-400" },
                { label: "F1 Wait India", value: "~45 days", sub: "Mumbai consulate", color: "text-yellow-400" },
                { label: "EB2 India", value: "Jan 2012", sub: "Priority date", color: "text-red-400" },
                { label: "OPT Processing", value: "3-5 mo", sub: "Current average", color: "text-green-400" },
              ].map(s => (
                <div key={s.label} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                  <p className="text-gray-400 text-xs mb-1">{s.label}</p>
                  <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ALERT BANNER */}
      <div className="bg-amber-500 text-black py-3 px-6">
        <div className="max-w-6xl mx-auto flex items-center gap-3 text-sm font-semibold">
          <AlertTriangle size={16} />
          <span>Latest: USCIS FY2026 H1B cap reached. FY2027 registration opens March 2026. Check my.uscis.gov for status.</span>
          <Link href="/h1b" className="ml-auto underline whitespace-nowrap">Learn more →</Link>
        </div>
      </div>

      {/* VISA CATEGORIES */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="text-blue-600 text-sm font-bold tracking-widest uppercase">Visa Categories</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2">Everything You Need</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Comprehensive guides for every stage of your US immigration journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              href: "/h1b", title: "H1B Visa", badge: "Cap Closed", badgeBg: "bg-red-100 text-red-700",
              img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80",
              desc: "Specialty occupation visa for skilled workers. Lottery, timeline, and filing guides.",
              color: "from-blue-900 to-blue-700", stats: "65K annual cap"
            },
            {
              href: "/f1-opt", title: "F1 / OPT", badge: "Rolling", badgeBg: "bg-green-100 text-green-700",
              img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
              desc: "Student visa and Optional Practical Training work authorization for graduates.",
              color: "from-emerald-900 to-emerald-700", stats: "12 months OPT"
            },
            {
              href: "/stem-opt", title: "STEM OPT", badge: "24 Months", badgeBg: "bg-purple-100 text-purple-700",
              img: "https://images.unsplash.com/photo-1532094349884-543559244441?w=600&q=80",
              desc: "24-month STEM extension with E-Verify employer and I-983 training plan.",
              color: "from-purple-900 to-purple-700", stats: "36 months total"
            },
            {
              href: "/green-card", title: "Green Card", badge: "EB2: Jan 2012", badgeBg: "bg-red-100 text-red-700",
              img: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&q=80",
              desc: "Permanent residence through employment, family, or investment categories.",
              color: "from-yellow-900 to-yellow-700", stats: "EB1 Current"
            },
            {
              href: "/citizenship", title: "Citizenship", badge: "8-12 Months", badgeBg: "bg-blue-100 text-blue-700",
              img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
              desc: "Naturalization process, N-400 guide, civics test prep, and eligibility.",
              color: "from-red-900 to-red-700", stats: "$760 filing fee"
            },
            {
              href: "/travel-alerts", title: "Travel Alerts", badge: "Updated", badgeBg: "bg-orange-100 text-orange-700",
              img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
              desc: "Critical travel rules for visa holders. Advance Parole and re-entry guides.",
              color: "from-slate-900 to-slate-700", stats: "High Risk: AOS pending"
            },
          ].map(s => (
            <Link key={s.href} href={s.href}>
              <div className="group relative rounded-3xl overflow-hidden h-80 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-80`} />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <span className={`self-start text-xs px-3 py-1 rounded-full font-bold ${s.badgeBg}`}>{s.badge}</span>
                  <div>
                    <p className="text-white/70 text-xs mb-1">{s.stats}</p>
                    <h3 className="text-white text-2xl font-black mb-2">{s.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{s.desc}</p>
                    <div className="flex items-center gap-1 text-white/60 text-xs mt-3 group-hover:text-white/90 transition-colors">
                      <span>Learn more</span><ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* INDIA VISA SLOTS BANNER */}
      <div className="bg-[#0a1628] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80" alt="India" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <span className="text-orange-400 text-sm font-bold tracking-widest uppercase">🇮🇳 India</span>
                <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-3">US Consulate Visa Slots</h2>
                <p className="text-gray-400 max-w-lg">Check real-time appointment availability across all 5 US consulates in India — Mumbai, Delhi, Chennai, Hyderabad & Kolkata.</p>
              </div>
              <Link href="/visa-slots" className="group flex items-center gap-3 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-5 rounded-2xl transition-all duration-300 whitespace-nowrap hover:shadow-lg hover:shadow-orange-500/30">
                Check Slots <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* LATEST NEWS */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-blue-600 text-sm font-bold tracking-widest uppercase">News & Updates</span>
            <h2 className="text-4xl font-black text-gray-900 mt-1">Latest Updates</h2>
          </div>
          <div className="h-px flex-1 bg-gray-100 ml-8 mb-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { tag: "H1B", tagBg: "bg-red-100 text-red-700", title: "USCIS implements new H1B lottery with beneficiary-centric selection system", date: "Mar 10, 2026", href: "/h1b", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80" },
            { tag: "Green Card", tagBg: "bg-yellow-100 text-yellow-700", title: "Visa Bulletin April 2026: EB2 India retrogresses by 6 months", date: "Mar 8, 2026", href: "/green-card", img: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&q=80" },
            { tag: "STEM OPT", tagBg: "bg-purple-100 text-purple-700", title: "DHS proposes new STEM OPT employer training plan requirements", date: "Mar 5, 2026", href: "/stem-opt", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80" },
            { tag: "F1", tagBg: "bg-green-100 text-green-700", title: "State Dept expands F1 visa interview waiver program to more countries", date: "Mar 1, 2026", href: "/f1-opt", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80" },
            { tag: "Travel", tagBg: "bg-orange-100 text-orange-700", title: "Increased document checks at US ports of entry for H1B/L1 holders", date: "Feb 25, 2026", href: "/travel-alerts", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80" },
            { tag: "Citizenship", tagBg: "bg-blue-100 text-blue-700", title: "N-400 processing times drop to 8 months — fastest in 3 years", date: "Feb 20, 2026", href: "/citizenship", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
          ].map((n, i) => (
            <Link key={i} href={n.href}>
              <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="h-40 overflow-hidden">
                  <img src={n.img} alt={n.tag} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${n.tagBg}`}>{n.tag}</span>
                  <p className="text-gray-800 font-semibold text-sm mt-3 leading-snug group-hover:text-blue-700 transition-colors">{n.title}</p>
                  <p className="text-gray-400 text-xs mt-2">{n.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* WHY US */}
      <div className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-sm font-bold tracking-widest uppercase">Why ImmigrationHub</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Built for Immigrants</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Clock size={28} className="text-blue-600" />, title: "Real-Time Updates", desc: "Latest news and policy changes updated daily from official USCIS and State Dept sources." },
              { icon: <Shield size={28} className="text-green-600" />, title: "Accurate Info", desc: "All information verified against official government sources and immigration attorneys." },
              { icon: <BookOpen size={28} className="text-purple-600" />, title: "Step-by-Step Guides", desc: "Clear, actionable checklists and timelines for every visa category and process." },
              { icon: <Globe size={28} className="text-orange-600" />, title: "India Focused", desc: "Special coverage of Indian consulate slots, EB2/EB3 backlogs, and India-specific updates." },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DISCLAIMER */}
      <div className="bg-[#0a1628] py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 text-sm">⚠️ This website is for informational purposes only. Always consult a licensed immigration attorney for legal advice specific to your situation.</p>
        </div>
      </div>

    </div>
  )
}
