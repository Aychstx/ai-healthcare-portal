import { useState } from 'react';
import type { Appointment } from '../lib/types';
import { uid, waLink } from '../lib/health';
import { Badge, SectionTitle } from './ui';

interface Props { appointments: Appointment[]; setAppointments: (a: Appointment[]) => void; patientNames: string[]; doctorNames: string[]; patientPhones: Record<string, string>; }
const FLOW: Appointment['status'][] = ['Scheduled', 'Checked In', 'Completed'];

export default function AppointmentsPanel({ appointments, setAppointments, patientNames, doctorNames, patientPhones }: Props) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({ patient: patientNames[0] ?? '', doctor: doctorNames[0] ?? '', date: '2027-01-02', time: '10:00', type: 'Consultation' as Appointment['type'], priority: 'Routine' as Appointment['priority'] });

  const book = () => {
    const clash = appointments.some((a) => a.doctor === form.doctor && a.date === form.date && a.time === form.time && a.status !== 'Cancelled');
    if (clash) { setError(`Double-booking prevented: ${form.doctor} already has an appointment on ${form.date} at ${form.time}. Choose another slot.`); return; }
    setError('');
    setAppointments([{ id: uid(), ...form, status: 'Scheduled' }, ...appointments]);
  };
  const advance = (a: Appointment) => {
    const next = FLOW[Math.min(FLOW.length - 1, FLOW.indexOf(a.status) + 1)];
    setAppointments(appointments.map((x) => x.id === a.id ? { ...x, status: next } : x));
  };

  return (
    <section>
      <SectionTitle title="Appointments" sub="Book consultations, follow-ups, procedures and telehealth — double-booking is blocked automatically." />
      <div className="card mb-4 grid gap-3 md:grid-cols-4">
        <select className="input" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} aria-label="Patient">{patientNames.map((n) => <option key={n}>{n}</option>)}</select>
        <select className="input" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} aria-label="Doctor">{doctorNames.map((n) => <option key={n}>{n}</option>)}</select>
        <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-label="Date" />
        <input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} aria-label="Time" />
        <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Appointment['type'] })} aria-label="Type">
          {(['Consultation', 'Follow-up', 'Lab Review', 'Procedure', 'Telehealth'] as Appointment['type'][]).map((t) => <option key={t}>{t}</option>)}
        </select>
        <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Appointment['priority'] })} aria-label="Priority">
          {(['Routine', 'Urgent', 'Emergency'] as Appointment['priority'][]).map((t) => <option key={t}>{t}</option>)}
        </select>
        <button className="btn-primary md:col-span-2" onClick={book}>Book appointment</button>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800 md:col-span-4">{error}</p>}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {appointments.map((a) => (
          <article key={a.id} className="card">
            <h3 className="font-extrabold text-[#172333]">{a.patient}</h3>
            <p className="text-sm text-[#1d2227]/70">{a.doctor} · {a.type}</p>
            <p className="mt-1 font-semibold">{a.date} at {a.time}</p>
            <div className="mt-3 flex gap-2"><Badge text={a.priority} /><Badge text={a.status} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              {a.status !== 'Completed' && a.status !== 'Cancelled' && <button className="btn-primary" onClick={() => advance(a)}>{a.status === 'Scheduled' ? 'Check in' : 'Complete visit'}</button>}
              {a.status === 'Scheduled' && <button className="btn-soft" onClick={() => setAppointments(appointments.map((x) => x.id === a.id ? { ...x, status: 'Cancelled' } : x))}>Cancel</button>}
              <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(patientPhones[a.patient] ?? '0300-0000000', `Assalamualaikum ${a.patient}, reminder: your ${a.type} appointment with ${a.doctor} is on ${a.date} at ${a.time}.`)}>WhatsApp reminder</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
