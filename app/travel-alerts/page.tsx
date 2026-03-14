import { AlertTriangle, AlertCircle, Info } from "lucide-react"
export const metadata = { title: "Travel Alerts for Visa Holders 2026 - ImmigrationHub" }
const rules = [
  { visa: "H1B", status: "Generally Safe", color: "bg-green-100 text-green-700", desc: "Can travel freely. Need valid H1B visa stamp to re-enter. Carry all original H1B documents including I-797 approval notice." },
  { visa: "F1 / OPT", status: "Caution", color: "bg-yellow-100 text-yellow-700", desc: "Need valid F1 visa stamp, I-20 signed within 1 year, and valid EAD for OPT travel. Reapply for F1 visa if expired." },
  { visa: "STEM OPT", status: "Caution", color: "bg-yellow-100 text-yellow-700", desc: "Same as F1/OPT rules. Ensure new I-20 reflects STEM OPT. Carry signed I-983 training plan as supporting document." },
  { visa: "I-485 Pending", status: "High Risk", color: "bg-red-100 text-red-700", desc: "DO NOT travel without Advance Parole (I-131). Traveling without AP may abandon your AOS application." },
  { visa: "Green Card (LPR)", status: "Generally Safe", color: "bg-green-100 text-green-700", desc: "Cannot stay outside US more than 6 consecutive months. Over 1 year requires Re-entry Permit filed before departure." },
  { visa: "N-400 Pending", status: "Caution", color: "bg-yellow-100 text-yellow-700", desc: "Extended trips may affect continuous residence requirement. Notify USCIS if travel exceeds 6 months." },
]
const alerts = [
  { level: "danger", title: "Increased Port of Entry Scrutiny", desc: "H1B and L1 holders reporting increased document checks at major US airports. Carry complete petition documents.", date: "Mar 2026" },
  { level: "warning", title: "Canada Travel — New Requirements", desc: "Re-entering US from Canada with OPT EAD may require additional documentation. Carry I-20, EAD, and employment letter.", date: "Feb 2026" },
  { level: "info", title: "Visa Stamp Renewals in Third Countries", desc: "H1B holders can renew visa stamps in countries other than their home country. Check embassy availability.", date: "Jan 2026" },
  { level: "danger", title: "Advance Parole Processing Delays", desc: "I-131 Advance Parole currently taking 4-6 months. Apply well in advance before any planned travel.", date: "Jan 2026" },
]
const alertStyles: Record<string,string> = { danger:"bg-red-50 border-red-200 text-red-700", warning:"bg-yellow-50 border-yellow-200 text-yellow-700", info:"bg-blue-50 border-blue-200 text-blue-700" }
export default function TravelAlertsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80" alt="Travel" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full font-medium">Updated March 2026</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">Travel Alerts</h1>
      <p className="text-gray-500 text-lg mb-6">Critical travel information and rules for all visa holders traveling outside the US.</p>
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3 mb-8">
        <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={20} />
        <p className="text-red-700 text-sm"><strong>Critical:</strong> If your I-485 is pending, do NOT travel without an approved Advance Parole (I-131). Unauthorized travel will abandon your green card application.</p>
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Current Alerts</h2>
      <div className="space-y-3 mb-10">
        {alerts.map((a,i)=>(
          <div key={i} className={`border rounded-lg p-4 ${alertStyles[a.level]}`}>
            <div className="flex items-center gap-2 font-semibold text-sm mb-1">{a.title}<span className="ml-auto text-xs font-normal opacity-70">{a.date}</span></div>
            <p className="text-sm opacity-90">{a.desc}</p>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Travel Rules by Visa Type</h2>
      <div className="space-y-3 mb-10">
        {rules.map((r,i)=>(
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-gray-800">{r.visa}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.color}`}>{r.status}</span>
            </div>
            <p className="text-sm text-gray-600">{r.desc}</p>
          </div>
        ))}
      </div>
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Emergency Contacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[{name:"USCIS Contact Center",phone:"1-800-375-5283",hours:"Mon-Fri 8am-8pm ET"},{name:"DOS Visa Information",phone:"1-202-501-4444",hours:"Mon-Fri 8am-8pm ET"},{name:"CBP Traveler Inquiry",phone:"1-877-227-5511",hours:"24/7"}].map(c=>(
            <div key={c.name} className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="font-semibold text-gray-800 text-sm">{c.name}</p>
              <p className="text-blue-900 font-bold mt-1">{c.phone}</p>
              <p className="text-xs text-gray-400 mt-1">{c.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
