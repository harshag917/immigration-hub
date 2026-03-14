import { CheckCircle, Circle, AlertTriangle } from "lucide-react"
export const metadata = { title: "F1 Visa & OPT Guide 2026 - ImmigrationHub" }
const steps = [
  { title: "Request OPT from DSO", desc: "Contact your International Student Office with intent to apply.", done: true },
  { title: "Get new I-20 with OPT recommendation", desc: "DSO updates SEVIS and issues new I-20 signed within 30 days.", done: true },
  { title: "File I-765 with USCIS", desc: "File online at uscis.gov. Pay $410 filing fee.", done: false, active: true },
  { title: "Receive EAD Card", desc: "Employment Authorization Document — your official work permit.", done: false },
  { title: "Report employer to SEVP", desc: "Update employer info in SEVP portal within 10 days of starting work.", done: false },
]
const rules = [
  { text: "Full-time enrollment each semester", done: true },
  { text: "Valid I-20 at all times", done: true },
  { text: "Report address changes to DSO within 10 days", done: true },
  { text: "Maintain valid passport (6 months ahead)", done: false, active: true },
  { text: "Apply for OPT 90 days before graduation", done: false },
  { text: "Max 90 days unemployment during OPT", done: false },
]
export default function F1Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80" alt="F1 Student Visa" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">Rolling Applications</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">F1 Visa & OPT Guide</h1>
      <p className="text-gray-500 text-lg mb-6">Student visa and Optional Practical Training — complete guide for international students.</p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3 mb-8">
        <AlertTriangle className="text-blue-500 shrink-0 mt-0.5" size={20} />
        <p className="text-blue-700 text-sm">Apply for OPT <strong>no earlier than 90 days before</strong> graduation. Processing takes 3-5 months — apply early!</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[{l:"OPT Duration",v:"12 Months",s:"Standard OPT"},{l:"Apply Window",v:"90 Days",s:"Before graduation"},{l:"Processing",v:"3-5 Months",s:"Current average"},{l:"Unemployment Limit",v:"90 Days",s:"Max during OPT"}].map(s=>(
          <div key={s.l} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{s.l}</p>
            <p className="text-2xl font-bold text-blue-900">{s.v}</p>
            <p className="text-xs text-gray-400 mt-1">{s.s}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">OPT Application Steps</h2>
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
          <h2 className="text-xl font-bold text-gray-800 mb-4">F1 Status Maintenance</h2>
          <ul className="space-y-3">
            {rules.map((r,i)=>(
              <li key={i} className="flex items-start gap-2 text-sm">
                {r.done?<CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/>:r.active?<Circle size={16} className="text-yellow-500 shrink-0 mt-0.5"/>:<Circle size={16} className="text-gray-300 shrink-0 mt-0.5"/>}
                <span className={r.done?"text-gray-700":r.active?"text-yellow-700 font-medium":"text-gray-400"}>{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
