import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import PatientsPanel from './components/PatientsPanel';
import DoctorsPanel from './components/DoctorsPanel';
import AppointmentsPanel from './components/AppointmentsPanel';
import ReportsPanel from './components/ReportsPanel';
import BillingPanel from './components/BillingPanel';
import PharmacyPanel from './components/PharmacyPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedAppointments, seedBills, seedDoctors, seedMedicines, seedPatients, seedReports } from './lib/data';
import { activePatients, criticalReports, lowStock, outstanding, pkr, portalScore } from './lib/health';
import type { MessageLog, Tab } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [patients, setPatients] = useLocalStorage('health-patients', seedPatients);
  const [doctors, setDoctors] = useLocalStorage('health-doctors', seedDoctors);
  const [appointments, setAppointments] = useLocalStorage('health-appointments', seedAppointments);
  const [reports, setReports] = useLocalStorage('health-reports', seedReports);
  const [bills, setBills] = useLocalStorage('health-bills', seedBills);
  const [medicines, setMedicines] = useLocalStorage('health-medicines', seedMedicines);
  const [log, setLog] = useLocalStorage<MessageLog[]>('health-messages', []);

  const score = portalScore(patients, doctors, appointments, reports, bills, medicines);
  const patientPhones = Object.fromEntries(patients.map((p) => [p.name, p.phone]));
  const stats = [
    { value: `${score}/100`, label: 'Portal health score' },
    { value: `${activePatients(patients).length}`, label: 'Active patients' },
    { value: `${doctors.filter((d) => d.status === 'Available').length}/${doctors.length}`, label: 'Doctors available' },
    { value: `${appointments.filter((a) => a.status === 'Scheduled' || a.status === 'Checked In').length}`, label: 'Upcoming appointments' },
    { value: `${criticalReports(reports).length}`, label: 'Flagged reports' },
    { value: pkr(outstanding(bills)), label: 'Outstanding billing' },
    { value: `${lowStock(medicines).length}`, label: 'Pharmacy reorder alerts' },
  ];

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <StatsBar stats={stats} />
      <main className="mx-auto max-w-7xl px-4 py-5">
        {tab === 'Overview' && <OverviewPanel score={score} patients={patients} doctors={doctors} appointments={appointments} reports={reports} bills={bills} medicines={medicines} />}
        {tab === 'Patients' && <PatientsPanel patients={patients} setPatients={setPatients} doctorNames={doctors.map((d) => d.name)} />}
        {tab === 'Doctors' && <DoctorsPanel doctors={doctors} setDoctors={setDoctors} />}
        {tab === 'Appointments' && <AppointmentsPanel appointments={appointments} setAppointments={setAppointments} patientNames={patients.map((p) => p.name)} doctorNames={doctors.map((d) => d.name)} patientPhones={patientPhones} />}
        {tab === 'Reports' && <ReportsPanel reports={reports} setReports={setReports} patientNames={patients.map((p) => p.name)} patientPhones={patientPhones} />}
        {tab === 'Billing' && <BillingPanel bills={bills} setBills={setBills} patientNames={patients.map((p) => p.name)} patientPhones={patientPhones} />}
        {tab === 'Pharmacy' && <PharmacyPanel medicines={medicines} setMedicines={setMedicines} />}
        {tab === 'Analytics' && <AnalyticsPanel patients={patients} doctors={doctors} appointments={appointments} reports={reports} bills={bills} medicines={medicines} />}
        {tab === 'WhatsApp' && <WhatsAppPanel patients={patients} log={log} setLog={setLog} />}
      </main>
      <footer className="bg-[#172333] py-8 text-center text-sm text-[#e8cfc0]">
        <p className="font-bold text-white">AI Healthcare Portal — by Ayesha Qaisar</p>
        <p className="mt-1">Professional Web Developer, Researcher and Mentor · Custom full-stack version: aychstx@gmail.com</p>
        <p className="mt-1 text-white/60">Demo with clearly-labelled sample data. No real patient records, no live medical claim. © 2026 Ayesha Qaisar. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
