import { useState } from 'react';
import type { Patient, Risk } from '../lib/types';
import { triageScore, uid, waLink } from '../lib/health';
import { Badge, SectionTitle } from './ui';

interface Props { patients: Patient[]; setPatients: (p: Patient[]) => void; doctorNames: string[]; }
const STATUSES: Patient['status'][] = ['Admitted', 'OPD', 'Emergency', 'Follow-up', 'Discharged'];

export default function PatientsPanel({ patients, setPatients, doctorNames }: Props) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<'All' | Patient['status']>('All');
  const [form, setForm] = useState({ name: '', phone: '', age: 35, gender: 'Female' as Patient['gender'], city: 'Rawalpindi', condition: '', doctor: doctorNames[0] ?? '', ward: 'OPD', risk: 'Moderate' as Risk });
  const shown = patients.filter((p) => (filter === 'All' || p.status === filter) && `${p.name} ${p.condition} ${p.city} ${p.doctor}`.toLowerCase().includes(q.toLowerCase()));

  const add = () => {
    if (!form.name.trim() || !form.condition.trim()) return;
    setPatients([{ id: uid(), ...form, status: 'OPD', admitted: new Date().toISOString().slice(0, 10) }, ...patients]);
    setForm({ ...form, name: '', phone: '', condition: '' });
  };

  return (
    <section>
      <SectionTitle title="Patients" sub="Register, triage and track every patient — status, risk and WhatsApp follow-up." />
      <div className="card mb-4 grid gap-3 md:grid-cols-4">
        <input className="input" placeholder="Patient name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="WhatsApp 03xx-xxxxxxx" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input" placeholder="Condition / diagnosis" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} />
        <div className="flex gap-2">
          <input className="input" type="number" min={0} max={120} value={form.age} onChange={(e) => setForm({ ...form, age: Number(e.target.value) })} aria-label="Age" />
          <select className="input" value={form.risk} onChange={(e) => setForm({ ...form, risk: e.target.value as Risk })} aria-label="Risk">
            {(['Low', 'Moderate', 'High', 'Critical'] as Risk[]).map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <select className="input" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} aria-label="Doctor">
          {doctorNames.map((d) => <option key={d}>{d}</option>)}
        </select>
        <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input className="input" placeholder="Ward / clinic" value={form.ward} onChange={(e) => setForm({ ...form, ward: e.target.value })} />
        <button className="btn-primary" onClick={add}>Register patient</button>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <input className="input max-w-xs" placeholder="Search patient, condition, city…" value={q} onChange={(e) => setQ(e.target.value)} />
        {(['All', ...STATUSES] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-2 text-sm font-semibold ${filter === s ? 'bg-[#172333] text-white' : 'bg-white ring-1 ring-[#d9b8a5]'}`}>{s}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((p) => (
          <article key={p.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-extrabold text-[#172333]">{p.name}</h3><p className="text-sm text-[#1d2227]/70">{p.age} · {p.gender} · {p.city}</p></div>
              <p className="text-right"><span className="block text-xl font-extrabold text-[#172333]">{triageScore(p)}%</span><span className="text-xs font-bold uppercase">AI triage</span></p>
            </div>
            <p className="mt-2 text-sm"><strong>{p.condition}</strong><br />{p.doctor} · {p.ward}<br />Since {p.admitted} · {p.phone}</p>
            <div className="mt-3 flex flex-wrap gap-2"><Badge text={p.status} /><Badge text={p.risk} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <select className="input max-w-[150px]" value={p.status} aria-label="Status" onChange={(e) => setPatients(patients.map((x) => x.id === p.id ? { ...x, status: e.target.value as Patient['status'] } : x))}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(p.phone, `Assalamualaikum ${p.name}, this is your care team. How are you feeling today? Your next review with ${p.doctor} can be booked here.`)}>WhatsApp</a>
              <button className="btn-soft" onClick={() => setPatients(patients.filter((x) => x.id !== p.id))}>Remove</button>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p className="card text-sm">No patients match this search.</p>}
    </section>
  );
}
