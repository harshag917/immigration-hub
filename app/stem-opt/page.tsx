import { CheckCircle, Circle, AlertTriangle } from "lucide-react"
export const metadata = { title: "STEM OPT Extension Guide 2026 - ImmigrationHub" }
const steps = [
  { title: "Confirm STEM degree eligibility", desc: "Check DHS STEM designated degree program list at ICE.gov.", done: true },
  { title: "Get I-983 Training Plan signed", desc: "Employer completes and signs the training plan form.", done: true },
  { title: "DSO recommends STEM OPT on new I-20", desc: "Submit I-983 to your DSO and request updated I-20.", done: false, active: true },
  { title: "File I-765 with USCIS", desc: "File at least 90 days before current OPT EAD expires. Pay $410.", done: false },
  { title: "Receive new EAD", desc: "Valid for 24 months from your OPT end date.", done: false },
]
const checklist = [
  { text: "Degree in STEM field (check DHS STEM list)", done: true },
  { text: "Current valid OPT EAD card", done: true },
  { text: "Employer enrolled in E-Verify", done: true },
  { text: "Signed I-983 Training Plan", done: false, active: true },
  { text: "File I-765 before OPT expires", done: false },
  { text: "Submit 6-month self-evaluation report", done: false },
  { text: "Annual evaluation by supervisor", done: false },
]
export default function StemOptPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1532094349884-543559244441?w=1200&q=80" alt="STEM OPT" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full font-medium">24-Month Extension</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">STEM OPT Extension Guide</h1>
      <p className="text-gray-500 text-lg mb-6">Extend your OPT by 24 months if you have a STEM degree. Total work authorization: 36 months.</p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3 mb-8">
        <AlertTriangle className="text-blue-500 shrink-0 mt-0.5" size={20} />
        <p className="text-blue-700 text-sm"><strong>Important:</strong> Your employer MUST be enrolled in E-Verify. File I-765 at least 90 days before OPT expires.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[{l:"Extension",v:"24 Months",s:"After 12-mo OPT"},{l:"Total OPT",v:"36 Months",s:"12 + 24 months"},{l:"Filing Fee",v:"$410",s:"I-765 form"},{l:"E-Verify",v:"Required",s:"Employer must enroll"}].map(s=>(
          <div key={s.l} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{s.l}</p>
            <p className="text-2xl font-bold text-purple-900">{s.v}</p>
            <p className="text-xs text-gray-400 mt-1">{s.s}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">STEM OPT Steps</h2>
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
          <h2 className="text-xl font-bold text-gray-800 mb-4">Requirements Checklist</h2>
          <ul className="space-y-3">
            {checklist.map((r,i)=>(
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
