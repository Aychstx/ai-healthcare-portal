import type { Appointment, Bill, Doctor, LabReport, Medicine, Patient } from '../lib/types';
import { criticalReports, lowStock, outstanding, pkr, triageScore, waLink } from '../lib/health';
import { Badge, SectionTitle } from './ui';

interface Props { score: number; patients: Patient[]; doctors: Doctor[]; appointments: Appointment[]; reports: LabReport[]; bills: Bill[]; medicines: Medicine[]; }

export default function OverviewPanel({ score, patients, doctors, appointments, reports, bills, medicines }: Props) {
  const alerts: string[] = [
    ...patients.filter((p) => p.risk === 'Critical').map((p) => `Critical patient: ${p.name} (${p.condition}) — ${p.ward}`),
    ...criticalReports(reports).filter((r) => r.status === 'Ready').map((r) => `${r.flag} report ready: ${r.test} for ${r.patient} — ${r.result}`),
    ...bills.filter((b) => b.status === 'Overdue').map((b) => `Overdue bill: ${b.patient} owes ${pkr(b.amount - b.paid)} (${b.item})`),
    ...lowStock(medicines).map((m) => m.stock === 0 ? `Out of stock: ${m.name}` : `Low stock: ${m.name} (${m.stock} left)`),
    ...appointments.filter((a) => a.priority === 'Emergency' && a.status === 'Scheduled').map((a) => `Emergency appointment: ${a.patient} with ${a.doctor} at ${a.time}`),
  ];
  const urgent = [...patients].filter((p) => p.status !== 'Discharged').sort((a, b) => triageScore(b) - triageScore(a)).slice(0, 4);
  const today = appointments.filter((a) => a.status === 'Scheduled' || a.status === 'Checked In').slice(0, 4);

  return (
    <section>
      <SectionTitle title="Hospital overview" sub="Live command centre — triage, alerts, today's clinic and money waiting." />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card bg-[#172333] text-white">
          <p className="text-xs font-bold tracking-widest text-[#e8cfc0] uppercase">AI Portal Health Score</p>
          <p className="mt-2 text-6xl font-extrabold">{score}<span className="text-2xl text-[#e8cfc0]">/100</span></p>
          <p className="mt-2 text-sm text-white/80">From doctor availability, report readiness, collection rate, pharmacy stock and appointment flow.</p>
          <p className="mt-4 rounded-xl bg-white/10 p-3 text-sm font-semibold">Outstanding billing: {pkr(outstanding(bills))}</p>
          <p className="mt-2 text-sm text-white/70">{doctors.filter((d) => d.status === 'Available').length} of {doctors.length} doctors available now</p>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Needs attention now</h3>
          <div className="space-y-2">
            {alerts.slice(0, 6).map((a) => <p key={a} className="rounded-xl bg-[#f8ede5] p-3 text-sm font-medium">{a}</p>)}
            {alerts.length === 0 && <p className="text-sm">All clear — no critical alerts.</p>}
          </div>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Highest triage priority (AI score)</h3>
          <div className="space-y-2">
            {urgent.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl bg-[#f8ede5] p-3">
                <div>
                  <p className="text-sm font-bold">{p.name}</p>
                  <p className="text-xs text-[#1d2227]/70">{p.condition} · {p.doctor}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-[#172333]">{triageScore(p)}%</p>
                  <Badge text={p.risk} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card mt-4">
        <h3 className="mb-3 font-extrabold text-[#172333]">Upcoming appointments</h3>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {today.map((a) => (
            <div key={a.id} className="rounded-xl bg-[#f8ede5] p-4">
              <p className="font-bold">{a.patient}</p>
              <p className="text-sm text-[#1d2227]/70">{a.doctor} · {a.type}</p>
              <p className="mt-1 text-sm font-semibold">{a.date} at {a.time}</p>
              <div className="mt-2 flex gap-2"><Badge text={a.priority} /><Badge text={a.status} /></div>
              <a className="btn-soft mt-3 inline-block" target="_blank" rel="noreferrer" href={waLink(patients.find((p) => p.name === a.patient)?.phone ?? '0300-0000000', `Assalamualaikum ${a.patient}, reminder: your ${a.type} appointment with ${a.doctor} is on ${a.date} at ${a.time}. Please arrive 15 minutes early.`)}>WhatsApp reminder</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
