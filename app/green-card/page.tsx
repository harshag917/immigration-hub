import { AlertTriangle } from "lucide-react"
export const metadata = { title: "Green Card Guide 2026 - ImmigrationHub" }
const categories = [
  { cat: "EB1", title: "Priority Workers", desc: "Extraordinary ability, Outstanding professors, Multinational managers", status: "Current", color: "bg-green-100 text-green-700" },
  { cat: "EB2", title: "Advanced Degree", desc: "Master's or higher, National Interest Waiver (NIW) available", status: "Backlogged", color: "bg-red-100 text-red-700" },
  { cat: "EB3", title: "Skilled Workers", desc: "Bachelor's degree, skilled workers, unskilled workers", status: "Backlogged", color: "bg-red-100 text-red-700" },
  { cat: "EB5", title: "Investor Visa", desc: "$800K+ investment in US business creating 10+ jobs", status: "Limited", color: "bg-yellow-100 text-yellow-700" },
]
const dates = [
  { cat: "EB1 India", date: "Current", color: "text-green-600" },
  { cat: "EB2 India", date: "Jan 2012", color: "text-red-600" },
  { cat: "EB3 India", date: "Jan 2012", color: "text-red-600" },
  { cat: "EB1 China", date: "Current", color: "text-green-600" },
  { cat: "EB2 China", date: "Jun 2019", color: "text-yellow-600" },
  { cat: "EB2 ROW", date: "Current", color: "text-green-600" },
]
const steps = [
  { title: "PERM Labor Certification", desc: "Employer proves no qualified US workers available. Takes 8-18 months.", done: true },
  { title: "File I-140 Petition", desc: "Employer files immigrant visa petition with USCIS.", done: true },
  { title: "Wait for Priority Date", desc: "Monitor Visa Bulletin monthly. Can take years for India/China nationals.", done: false, active: true },
  { title: "File I-485 (Adjustment of Status)", desc: "Final step when priority date becomes current.", done: false },
  { title: "Biometrics & Interview", desc: "Attend biometrics appointment and possible interview at USCIS.", done: false },
  { title: "Receive Green Card", desc: "Approved! You are now a Lawful Permanent Resident.", done: false },
]
export default function GreenCardPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1200&q=80" alt="Green Card" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-medium">EB2 India: Jan 2012</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">Green Card Guide</h1>
      <p className="text-gray-500 text-lg mb-6">Permanent residence through employment, family, or investment — complete guide.</p>
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3 mb-8">
        <AlertTriangle className="text-yellow-500 shrink-0 mt-0.5" size={20} />
        <p className="text-yellow-700 text-sm"><strong>Visa Bulletin April 2026:</strong> EB2 India cut-off date is January 2012. Consider EB1 if you qualify — currently available for all countries.</p>
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Priority Dates (April 2026)</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {dates.map(d=>(
          <div key={d.cat} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{d.cat}</p>
            <p className={`text-2xl font-bold ${d.color}`}>{d.date}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Green Card Process</h2>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gray-200"></div>
            {steps.map((t,i)=>(
              <div key={i} className="relative mb-5 last:mb-0">
                <div className={`absolute -left-4 top-1 w-4 h-4 rounded-full border-2 ${t.done?"bg-green-500 border-green-500":t.active?"bg-yellow-400 border-yellow-400":"bg-white border-gray-300"}`}></div>
                <p className="font-semibold text-sm text-gray-800">{t.title}</p>
                <p className="text-xs text-gray-500 mt-1">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Employment-Based Categories</h2>
          <div className="space-y-3">
            {categories.map((c,i)=>(
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <span className="font-bold text-blue-900 text-sm w-8 shrink-0">{c.cat}</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{c.title}</p>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${c.color}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
