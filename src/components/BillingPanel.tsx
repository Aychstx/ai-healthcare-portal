import { useState } from 'react';
import type { Bill } from '../lib/types';
import { collected, outstanding, pkr, uid, waLink } from '../lib/health';
import { Badge, Bar, SectionTitle } from './ui';

interface Props { bills: Bill[]; setBills: (b: Bill[]) => void; patientNames: string[]; patientPhones: Record<string, string>; }

export default function BillingPanel({ bills, setBills, patientNames, patientPhones }: Props) {
  const [form, setForm] = useState({ patient: patientNames[0] ?? '', item: '', amount: 10000, method: 'Cash' as Bill['method'] });
  const total = bills.reduce((s, b) => s + b.amount, 0);
  const add = () => {
    if (!form.item.trim() || form.amount <= 0) return;
    setBills([{ id: uid(), ...form, paid: 0, due: '2027-01-08', status: 'Pending' }, ...bills]);
    setForm({ ...form, item: '' });
  };
  const pay = (b: Bill, full: boolean) => {
    const paid = full ? b.amount : Math.min(b.amount, b.paid + Math.ceil((b.amount - b.paid) / 2));
    setBills(bills.map((x) => x.id === b.id ? { ...x, paid, status: paid >= b.amount ? 'Paid' : 'Partial' } : x));
  };
  return (
    <section>
      <SectionTitle title="Billing" sub="Consultations, procedures, insurance and packages — collected vs outstanding at a glance." />
      <div className="card mb-4">
        <div className="flex flex-wrap justify-between gap-3">
          <p className="font-bold">Collected {pkr(collected(bills))} of {pkr(total)}</p>
          <p className="font-bold text-red-800">Outstanding {pkr(outstanding(bills))}</p>
        </div>
        <div className="mt-3"><Bar value={collected(bills)} max={total} /></div>
        <button className="btn-soft mt-4" onClick={() => window.print()}>Print billing report</button>
      </div>
      <div className="card mb-4 grid gap-3 md:grid-cols-5">
        <select className="input" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} aria-label="Patient">{patientNames.map((n) => <option key={n}>{n}</option>)}</select>
        <input className="input" placeholder="Service / package" value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} />
        <input className="input" type="number" min={0} value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} aria-label="Amount" />
        <select className="input" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value as Bill['method'] })} aria-label="Method">
          {(['Cash', 'Card', 'EasyPaisa', 'Insurance'] as Bill['method'][]).map((m) => <option key={m}>{m}</option>)}
        </select>
        <button className="btn-primary" onClick={add}>Create bill</button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {bills.map((b) => (
          <article key={b.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-extrabold text-[#172333]">{b.patient}</h3><p className="text-sm text-[#1d2227]/70">{b.item}</p></div>
              <Badge text={b.status} />
            </div>
            <p className="mt-3 text-sm">Total <strong>{pkr(b.amount)}</strong> · Paid <strong>{pkr(b.paid)}</strong><br />Balance <strong>{pkr(b.amount - b.paid)}</strong> · {b.method} · Due {b.due}</p>
            <div className="mt-3"><Bar value={b.paid} max={b.amount} /></div>
            {b.status !== 'Paid' && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-primary" onClick={() => pay(b, true)}>Mark paid</button>
                <button className="btn-soft" onClick={() => pay(b, false)}>Part payment</button>
                <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(patientPhones[b.patient] ?? '0300-0000000', `Assalamualaikum ${b.patient}, gentle reminder: balance ${pkr(b.amount - b.paid)} for ${b.item} is due ${b.due}. JazakAllah.`)}>WhatsApp reminder</a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
