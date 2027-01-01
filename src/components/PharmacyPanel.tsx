import { useState } from 'react';
import type { Medicine } from '../lib/types';
import { lowStock, pkr, uid } from '../lib/health';
import { Badge, Bar, SectionTitle } from './ui';

interface Props { medicines: Medicine[]; setMedicines: (m: Medicine[]) => void; }

export default function PharmacyPanel({ medicines, setMedicines }: Props) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', category: 'General', stock: 100, reorder: 30, price: 500, supplier: '' });
  const shown = medicines.filter((m) => `${m.name} ${m.category}`.toLowerCase().includes(q.toLowerCase()));
  const stockValue = medicines.reduce((s, m) => s + m.stock * m.price, 0);
  const add = () => {
    if (!form.name.trim()) return;
    setMedicines([{ id: uid(), ...form, expiry: '2027-12-31' }, ...medicines]);
    setForm({ ...form, name: '', supplier: '' });
  };
  const adjust = (m: Medicine, delta: number) =>
    setMedicines(medicines.map((x) => x.id === m.id ? { ...x, stock: Math.max(0, x.stock + delta) } : x));
  return (
    <section>
      <SectionTitle title="Pharmacy" sub={`Stock, reorder alerts and expiry watch — ${lowStock(medicines).length} item(s) need reordering, stock value ${pkr(stockValue)}.`} />
      <div className="card mb-4 grid gap-3 md:grid-cols-5">
        <input className="input" placeholder="Medicine name + strength" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="input" type="number" min={0} value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} aria-label="Stock" />
        <input className="input" type="number" min={0} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} aria-label="Price" />
        <button className="btn-primary" onClick={add}>Add medicine</button>
      </div>
      <input className="input mb-4 max-w-xs" placeholder="Search medicine or category…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((m) => (
          <article key={m.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-extrabold text-[#172333]">{m.name}</h3><p className="text-sm text-[#1d2227]/70">{m.category} · {m.supplier}</p></div>
              <Badge text={m.stock === 0 ? 'Out of stock' : m.stock <= m.reorder ? 'Low stock' : 'In stock'} />
            </div>
            <p className="mt-3 text-sm">Stock <strong>{m.stock}</strong> · Reorder at {m.reorder} · Price <strong>{pkr(m.price)}</strong><br />Expiry {m.expiry}</p>
            <div className="mt-3"><Bar value={m.stock} max={Math.max(m.reorder * 3, m.stock)} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn-soft" disabled={m.stock === 0} onClick={() => adjust(m, -1)}>Dispense 1</button>
              <button className="btn-primary" onClick={() => adjust(m, 50)}>Restock +50</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
