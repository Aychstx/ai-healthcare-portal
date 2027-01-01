import { useState } from 'react';
import type { MessageLog, Patient } from '../lib/types';
import { uid, waLink } from '../lib/health';
import { SectionTitle } from './ui';

interface Props { patients: Patient[]; log: MessageLog[]; setLog: (l: MessageLog[]) => void; }

const TEMPLATES: Record<string, (name: string) => string> = {
  'Appointment reminder': (n) => `Assalamualaikum ${n}, reminder: your appointment is coming up. Please arrive 15 minutes early and bring your previous reports.`,
  'Report ready': (n) => `Assalamualaikum ${n}, your lab report is ready. Please visit the portal desk or reply here and we will guide you.`,
  'Payment reminder': (n) => `Assalamualaikum ${n}, gentle reminder about your pending hospital bill. You can pay at reception, by card or EasyPaisa. JazakAllah.`,
  'Medicine refill': (n) => `Assalamualaikum ${n}, your prescribed medicine is due for refill. Our pharmacy can prepare it for pickup today.`,
  'Thank you / recovery': (n) => `Assalamualaikum ${n}, thank you for trusting our care team. Wishing you a speedy recovery — reply here anytime you need us.`,
};

export default function WhatsAppPanel({ patients, log, setLog }: Props) {
  const [patientName, setPatientName] = useState(patients[0]?.name ?? '');
  const [template, setTemplate] = useState(Object.keys(TEMPLATES)[0]);
  const patient = patients.find((p) => p.name === patientName) ?? patients[0];
  const message = patient ? TEMPLATES[template](patient.name) : '';
  const send = () => {
    if (!patient) return;
    setLog([{ id: uid(), to: patient.name, template, at: new Date().toLocaleString('en-PK') }, ...log]);
    window.open(waLink(patient.phone, message), '_blank', 'noreferrer');
  };
  return (
    <section>
      <SectionTitle title="WhatsApp centre" sub="Personalised patient messages in one tap. Honest demo note: the custom version connects the official WhatsApp Business API." />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <label className="label" htmlFor="wa-patient">Patient</label>
          <select id="wa-patient" className="input" value={patient?.name ?? ''} onChange={(e) => setPatientName(e.target.value)}>
            {patients.map((p) => <option key={p.id}>{p.name}</option>)}
          </select>
          <label className="label mt-4" htmlFor="wa-template">Template</label>
          <select id="wa-template" className="input" value={template} onChange={(e) => setTemplate(e.target.value)}>
            {Object.keys(TEMPLATES).map((t) => <option key={t}>{t}</option>)}
          </select>
          <div className="mt-4 rounded-2xl rounded-bl-sm bg-[#dcf8c6] p-4 text-sm shadow-sm">{message}</div>
          <button className="btn-primary mt-4" onClick={send}>Send on WhatsApp</button>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Message log</h3>
          {log.length === 0 && <p className="text-sm text-[#1d2227]/70">No messages sent yet in this demo session.</p>}
          <div className="space-y-2">
            {log.slice(0, 10).map((m) => (
              <p key={m.id} className="rounded-xl bg-[#f8ede5] p-3 text-sm"><strong>{m.template}</strong> to {m.to}<br /><span className="text-[#1d2227]/70">{m.at}</span></p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
