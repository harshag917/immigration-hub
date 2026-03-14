import { CheckCircle, Circle } from "lucide-react"
export const metadata = { title: "US Citizenship Guide 2026 - ImmigrationHub" }
const steps = [
  { title: "File N-400 Application", desc: "Submit online at uscis.gov with biometrics fee. Total cost $760.", done: true },
  { title: "Biometrics Appointment", desc: "Fingerprints, photo, and signature at Application Support Center.", done: true },
  { title: "Background Check", desc: "FBI and USCIS background check. Takes 2-6 months.", done: false, active: true },
  { title: "Interview & Civics Test", desc: "English test + 10 civics questions. Must correctly answer 6 out of 10.", done: false },
  { title: "Oath Ceremony", desc: "Take the Oath of Allegiance. Receive Certificate of Naturalization.", done: false },
]
const requirements = [
  { text: "Green card holder for 5 years (3 if spouse of US citizen)", done: true },
  { text: "Continuous residence in the US", done: true },
  { text: "Physical presence 30 of last 60 months", done: true },
  { text: "Good moral character for past 5 years", done: false, active: true },
  { text: "English language proficiency", done: false },
  { text: "Pass civics test (100 questions, answer 6/10)", done: false },
  { text: "Take Oath of Allegiance", done: false },
]
const civics = [
  "What is the supreme law of the land?",
  "How many amendments does the Constitution have?",
  "What do we call the first ten amendments?",
  "Who makes federal laws in the US?",
  "How many US Senators are there?",
  "What is the economic system in the United States?",
  "Who is the Commander in Chief of the military?",
  "Name one branch of the US government.",
  "What happened on September 11, 2001?",
  "Name one US territory.",
]
export default function CitizenshipPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80" alt="US Citizenship" className="w-full h-52 object-cover rounded-xl mb-6" />
      <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">Processing: 8-12 Months</span>
      <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-2">US Citizenship Guide</h1>
      <p className="text-gray-500 text-lg mb-6">Become a United States citizen through naturalization — complete step-by-step guide.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[{l:"LPR Requirement",v:"5 Years",s:"3 yrs if married to USC"},{l:"Filing Fee",v:"$760",s:"N-400 form"},{l:"Processing",v:"8-12 Mo",s:"Current average"},{l:"Civics Test",v:"100 Q",s:"Pass 6 of 10 asked"}].map(s=>(
          <div key={s.l} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{s.l}</p>
            <p className="text-2xl font-bold text-blue-900">{s.v}</p>
            <p className="text-xs text-gray-400 mt-1">{s.s}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Naturalization Process</h2>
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
          <h2 className="text-xl font-bold text-gray-800 mb-4">Eligibility Checklist</h2>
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
        <h2 className="text-xl font-bold text-gray-800 mb-2">Sample Civics Questions</h2>
        <p className="text-sm text-gray-500 mb-4">You will be asked 10 of these 100 questions. You must answer 6 correctly.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {civics.map((q,i)=>(
            <div key={i} className="flex gap-2 text-sm p-2 bg-gray-50 rounded-lg">
              <span className="text-blue-600 font-bold shrink-0">{i+1}.</span>
              <span className="text-gray-700">{q}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
