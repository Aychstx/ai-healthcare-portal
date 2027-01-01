import type { Appointment, Bill, Doctor, LabReport, Medicine, Patient } from '../lib/types';
import { collected, groupCount, outstanding, pkr } from '../lib/health';
import { Bar, SectionTitle } from './ui';

interface Props { patients: Patient[]; doctors: Doctor[]; appointments: Appointment[]; reports: LabReport[]; bills: Bill[]; medicines: Medicine[]; }

function Chart({ title, rows }: { title: string; rows: { label: string; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="card">
      <h3 className="mb-4 font-extrabold text-[#172333]">{title}</h3>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="mb-1 flex justify-between text-sm font-semibold"><span>{r.label}</span><span>{r.value}</span></div>
            <Bar value={r.value} max={max} />
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm">No data yet.</p>}
      </div>
    </div>
  );
}

export default function AnalyticsPanel({ patients, doctors, appointments, reports, bills, medicines }: Props) {
  const total = bills.reduce((s, b) => s + b.amount, 0);
  const rate = total ? Math.round((collected(bills) / total) * 100) : 100;
  return (
    <section>
      <SectionTitle title="Analytics" sub="Operational insight for hospital management — load, risk, revenue and stock." />
      <div className="mb-4 grid gap-4 md:grid-cols-4">
        {[
          { v: pkr(collected(bills)), l: 'Revenue collected' },
          { v: pkr(outstanding(bills)), l: 'Outstanding billing' },
          { v: `${rate}%`, l: 'Collection rate' },
          { v: `${doctors.reduce((s, d) => s + d.patientsToday, 0)}`, l: 'Patients seen today' },
        ].map((s) => (
          <div key={s.l} className="card"><p className="text-2xl font-extrabold text-[#172333]">{s.v}</p><p className="mt-1 text-xs font-bold uppercase">{s.l}</p></div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Chart title="Patients by status" rows={groupCount(patients, (p) => p.status)} />
        <Chart title="Patients by risk level" rows={groupCount(patients, (p) => p.risk)} />
        <Chart title="Appointments by type" rows={groupCount(appointments, (a) => a.type)} />
        <Chart title="Reports by flag" rows={groupCount(reports, (r) => r.flag)} />
        <Chart title="Doctors by specialty" rows={groupCount(doctors, (d) => d.specialty)} />
        <Chart title="Medicines by category" rows={groupCount(medicines, (m) => m.category)} />
      </div>
      <button className="btn-primary mt-4" onClick={() => window.print()}>Print management report</button>
    </section>
  );
}
