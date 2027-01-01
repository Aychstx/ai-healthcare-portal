import { useState } from 'react';
import type { LabReport } from '../lib/types';
import { uid, waLink } from '../lib/health';
import { Badge, SectionTitle } from './ui';

interface Props { reports: LabReport[]; setReports: (r: LabReport[]) => void; patientNames: string[]; patientPhones: Record<string, string>; }

export default function ReportsPanel({ reports, setReports, patientNames, patientPhones }: Props) {
  const [filter, setFilter] = useState<'All' | LabReport['flag']>('All');
  const [form, setForm] = useState({ patient: patientNames[0] ?? '', test: '', category: 'Blood' as LabReport['category'], result: '', flag: 'Normal' as LabReport['flag'] });
  const shown = reports.filter((r) => filter === 'All' || r.flag === filter);
  const add = () => {
    if (!form.test.trim() || !form.result.trim()) return;
    setReports([{ id: uid(), ...form, date: new Date().toISOString().slice(0, 10), status: 'Ready' }, ...reports]);
    setForm({ ...form, test: '', result: '' });
  };
  return (
    <section>
      <SectionTitle title="Lab reports" sub="Results with clinical flags — critical values surface instantly, patients get them on WhatsApp." />
      <div className="card mb-4 grid gap-3 md:grid-cols-5">
        <select className="input" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} aria-label="Patient">{patientNames.map((n) => <option key={n}>{n}</option>)}</select>
        <input className="input" placeholder="Test name" value={form.test} onChange={(e) => setForm({ ...form, test: e.target.value })} />
        <input className="input" placeholder="Result" value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value })} />
        <select className="input" value={form.flag} onChange={(e) => setForm({ ...form, flag: e.target.value as LabReport['flag'] })} aria-label="Flag">
          {(['Normal', 'Borderline', 'Abnormal', 'Critical'] as LabReport['flag'][]).map((f) => <option key={f}>{f}</option>)}
        </select>
        <button className="btn-primary" onClick={add}>Add report</button>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(['All', 'Normal', 'Borderline', 'Abnormal', 'Critical'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-2 text-sm font-semibold ${filter === f ? 'bg-[#172333] text-white' : 'bg-white ring-1 ring-[#d9b8a5]'}`}>{f}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((r) => (
          <article key={r.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-extrabold text-[#172333]">{r.test}</h3><p className="text-sm text-[#1d2227]/70">{r.patient} · {r.category} · {r.date}</p></div>
              <Badge text={r.flag} />
            </div>
            <p className="mt-3 rounded-xl bg-[#f8ede5] p-3 font-semibold">{r.result}</p>
            <div className="mt-3"><Badge text={r.status} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              {r.status === 'Pending' && <button className="btn-primary" onClick={() => setReports(reports.map((x) => x.id === r.id ? { ...x, status: 'Ready' } : x))}>Mark ready</button>}
              {r.status === 'Ready' && <button className="btn-primary" onClick={() => setReports(reports.map((x) => x.id === r.id ? { ...x, status: 'Reviewed' } : x))}>Doctor reviewed</button>}
              <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(patientPhones[r.patient] ?? '0300-0000000', `Assalamualaikum ${r.patient}, your ${r.test} report is ${r.status.toLowerCase()}: ${r.result}. Please discuss it with your doctor at your next visit.`)}>Send on WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
