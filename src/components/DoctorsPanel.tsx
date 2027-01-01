import { useState } from 'react';
import type { Doctor } from '../lib/types';
import { pkr, uid, waLink } from '../lib/health';
import { Badge, SectionTitle } from './ui';

interface Props { doctors: Doctor[]; setDoctors: (d: Doctor[]) => void; }

export default function DoctorsPanel({ doctors, setDoctors }: Props) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', specialty: '', phone: '', fee: 4000, room: '' });
  const shown = doctors.filter((d) => `${d.name} ${d.specialty}`.toLowerCase().includes(q.toLowerCase()));
  const add = () => {
    if (!form.name.trim() || !form.specialty.trim()) return;
    setDoctors([{ id: uid(), ...form, patientsToday: 0, rating: 5.0, status: 'Available' }, ...doctors]);
    setForm({ name: '', specialty: '', phone: '', fee: 4000, room: '' });
  };
  return (
    <section>
      <SectionTitle title="Doctors" sub="Specialists, consultation fees, today's load and live availability." />
      <div className="card mb-4 grid gap-3 md:grid-cols-5">
        <input className="input" placeholder="Dr. Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Specialty" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} />
        <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input" type="number" min={0} value={form.fee} onChange={(e) => setForm({ ...form, fee: Number(e.target.value) })} aria-label="Fee" />
        <button className="btn-primary" onClick={add}>Add doctor</button>
      </div>
      <input className="input mb-4 max-w-xs" placeholder="Search doctor or specialty…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((d) => (
          <article key={d.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-extrabold text-[#172333]">{d.name}</h3><p className="text-sm text-[#1d2227]/70">{d.specialty} · {d.room}</p></div>
              <Badge text={d.status} />
            </div>
            <p className="mt-3 text-sm">Fee <strong>{pkr(d.fee)}</strong> · Rating <strong>{d.rating.toFixed(1)} / 5</strong><br />Patients today: <strong>{d.patientsToday}</strong> · {d.phone}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <select className="input max-w-[150px]" value={d.status} aria-label="Availability" onChange={(e) => setDoctors(doctors.map((x) => x.id === d.id ? { ...x, status: e.target.value as Doctor['status'] } : x))}>
                {(['Available', 'In Surgery', 'Off Duty'] as Doctor['status'][]).map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="btn-soft" onClick={() => setDoctors(doctors.map((x) => x.id === d.id ? { ...x, patientsToday: x.patientsToday + 1 } : x))}>+ Patient seen</button>
              <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(d.phone, `Assalamualaikum ${d.name}, clinic update: ${d.patientsToday} patients seen today. Next urgent case will be shared here.`)}>WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
