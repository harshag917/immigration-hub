import { CheckCircle, Circle, AlertTriangle, Clock, DollarSign, Users } from "lucide-react"
export const metadata = { title: "H1B Visa Guide 2026 - ImmigrationHub" }
const timeline = [
  { title: "Registration Opens (Mar 2026)", desc: "Employer registers on myUSCIS portal. $215 fee per registration.", done: true },
  { title: "Lottery Selection (Mar-Apr)", desc: "Random selection from all registrations. Results emailed to employers.", done: false, active: true },
  { title: "Petition Filing (Apr-Jun)", desc: "File I-129 petition. Premium processing available ($2,805).", done: false },
  { title: "Start Date (Oct 1)", desc: "H1B employment begins for approved petitions.", done: false },
]
const requirements = [
  { text: "Bachelor's degree or equivalent in specialty field", done: true },
  { text: "Job offer from US employer", done: true },
  { text: "LCA filed and certified by DOL", done: true },
  { text: "Selected in H1B lottery", done: false, active: true },
  { text: "I-129 petition filed with USCIS", done: false },
  { text: "Visa stamp at US consulate (if abroad)", done: false },
]
const news = [
  { tag: "Policy", title: "New H1B rule tightens specialty occupation definition for tech workers", date: "Feb 2026" },
  { tag: "Processing", title: "Premium processing time reduced to 15 business days", date: "Jan 2026" },
  { tag: "Lottery", title: "USCIS reports record 470,000+ H1B registrations for FY2026", date: "Mar 2025" },
]
export default function H1BPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80" alt="H1B Visa" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full font-medium">Cap Closed FY2026</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">H1B Visa Guide</h1>
      <p className="text-gray-500 text-lg mb-6">Specialty occupation visa for skilled foreign workers. Complete guide for FY2027.</p>
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3 mb-8">
        <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={20} />
        <p className="text-red-700 text-sm">FY2026 H1B cap is closed. Next registration period opens approximately <strong>March 2026</strong> for FY2027.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[{label:"Annual Cap",value:"65,000",sub:"Regular cap"},{label:"Masters Exemption",value:"20,000",sub:"US advanced degree"},{label:"Base Filing Fee",value:"$730",sub:"+ registration $215"},{label:"Validity",value:"3 Years",sub:"Extendable to 6"}].map(s=>(
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-blue-900">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">H1B Timeline FY2027</h2>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gray-200"></div>
            {timeline.map((t,i)=>(
              <div key={i} className="relative mb-5 last:mb-0">
                <div className={`absolute -left-4 top-1 w-4 h-4 rounded-full border-2 ${t.done?"bg-green-500 border-green-500":t.active?"bg-yellow-400 border-yellow-400":"bg-white border-gray-300"}`}></div>
                <p className="font-semibold text-sm text-gray-800">{t.title}</p>
                <p className="text-xs text-gray-500 mt-1">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Requirements Checklist</h2>
          <ul className="space-y-3">
            {requirements.map((r,i)=>(
              <li key={i} className="flex items-start gap-2 text-sm">
                {r.done?<CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/>:r.active?<Circle size={16} className="text-yellow-500 shrink-0 mt-0.5"/>:<Circle size={16} className="text-gray-300 shrink-0 mt-0.5"/>}
                <span className={r.done?"text-gray-700":r.active?"text-yellow-700 font-medium":"text-gray-400"}>{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent H1B Updates</h2>
        <div className="divide-y divide-gray-100">
          {news.map((n,i)=>(
            <div key={i} className="py-3">
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full mr-2">{n.tag}</span>
              <span className="text-sm font-medium text-gray-800">{n.title}</span>
              <p className="text-xs text-gray-400 mt-1">{n.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
