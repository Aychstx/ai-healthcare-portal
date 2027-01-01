import type { Tab } from '../lib/types';

const TABS: Tab[] = ['Overview', 'Patients', 'Doctors', 'Appointments', 'Reports', 'Billing', 'Pharmacy', 'Analytics', 'WhatsApp'];

export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <header className="bg-[#172333] text-white shadow">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0] uppercase">Flagship Healthcare Portal · PWA-Ready</p>
        <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">AI Healthcare Portal</h1>
        <p className="mt-1 text-sm text-[#e8cfc0]">by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor</p>
        <p className="mt-2 max-w-3xl text-sm text-white/80">Patients, doctors, appointments, lab reports, billing, pharmacy, analytics and WhatsApp — run an entire hospital or clinic from one fast dashboard. Sample data is clearly labelled; this demo holds no real patient records.</p>
        <nav className="mt-5 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? 'bg-[#e8cfc0] text-[#172333]' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}
