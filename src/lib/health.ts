import type { Appointment, Bill, Doctor, LabReport, Medicine, Patient } from './types';

export const pkr = (n: number) => `PKR ${Math.round(n).toLocaleString('en-PK')}`;
export const uid = () => Math.random().toString(36).slice(2, 9);
export const waLink = (phone: string, text: string) =>
  `https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(text)}`;

export const collected = (bills: Bill[]) => bills.reduce((s, b) => s + b.paid, 0);
export const outstanding = (bills: Bill[]) => bills.reduce((s, b) => s + Math.max(0, b.amount - b.paid), 0);
export const lowStock = (meds: Medicine[]) => meds.filter((m) => m.stock <= m.reorder);
export const criticalReports = (reports: LabReport[]) => reports.filter((r) => r.flag === 'Critical' || r.flag === 'Abnormal');
export const activePatients = (patients: Patient[]) => patients.filter((p) => p.status !== 'Discharged');

/** AI-style triage score 0-100: risk, age and emergency status. Demo logic only. */
export function triageScore(p: Patient): number {
  const base = { Low: 15, Moderate: 40, High: 70, Critical: 92 }[p.risk];
  const ageBoost = p.age >= 65 ? 6 : p.age <= 12 ? 4 : 0;
  const statusBoost = p.status === 'Emergency' ? 5 : p.status === 'Admitted' ? 2 : 0;
  return Math.min(99, base + ageBoost + statusBoost);
}

/** Portal health 0-100 from doctor availability, report readiness, billing and stock. */
export function portalScore(patients: Patient[], doctors: Doctor[], appointments: Appointment[], reports: LabReport[], bills: Bill[], meds: Medicine[]): number {
  const avail = doctors.length ? doctors.filter((d) => d.status === 'Available').length / doctors.length : 0;
  const ready = reports.length ? reports.filter((r) => r.status !== 'Pending').length / reports.length : 1;
  const total = bills.reduce((s, b) => s + b.amount, 0);
  const collection = total ? collected(bills) / total : 1;
  const stocked = meds.length ? meds.filter((m) => m.stock > m.reorder).length / meds.length : 1;
  const flow = appointments.length ? appointments.filter((a) => a.status !== 'Cancelled').length / appointments.length : 1;
  const load = patients.length ? 1 - activePatients(patients).filter((p) => p.risk === 'Critical').length / patients.length : 1;
  return Math.round((avail * 0.2 + ready * 0.15 + collection * 0.2 + stocked * 0.15 + flow * 0.15 + load * 0.15) * 100);
}

export function groupCount<T>(items: T[], key: (item: T) => string): { label: string; value: number }[] {
  const map = new Map<string, number>();
  items.forEach((i) => map.set(key(i), (map.get(key(i)) ?? 0) + 1));
  return [...map.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}
