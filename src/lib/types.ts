export type Tab = 'Overview' | 'Patients' | 'Doctors' | 'Appointments' | 'Reports' | 'Billing' | 'Pharmacy' | 'Analytics' | 'WhatsApp';
export type Risk = 'Low' | 'Moderate' | 'High' | 'Critical';
export interface Patient { id: string; name: string; phone: string; age: number; gender: 'Female' | 'Male'; city: string; condition: string; doctor: string; ward: string; status: 'Admitted' | 'OPD' | 'Emergency' | 'Follow-up' | 'Discharged'; risk: Risk; admitted: string; }
export interface Doctor { id: string; name: string; specialty: string; phone: string; fee: number; patientsToday: number; rating: number; room: string; status: 'Available' | 'In Surgery' | 'Off Duty'; }
export interface Appointment { id: string; patient: string; doctor: string; date: string; time: string; type: 'Consultation' | 'Follow-up' | 'Lab Review' | 'Procedure' | 'Telehealth'; priority: 'Routine' | 'Urgent' | 'Emergency'; status: 'Scheduled' | 'Checked In' | 'Completed' | 'Cancelled'; }
export interface LabReport { id: string; patient: string; test: string; category: 'Blood' | 'Imaging' | 'Cardiac' | 'Diabetes' | 'Pathology'; result: string; flag: 'Normal' | 'Borderline' | 'Abnormal' | 'Critical'; date: string; status: 'Pending' | 'Ready' | 'Reviewed'; }
export interface Bill { id: string; patient: string; item: string; amount: number; paid: number; method: 'Cash' | 'Card' | 'EasyPaisa' | 'Insurance'; due: string; status: 'Paid' | 'Partial' | 'Pending' | 'Overdue'; }
export interface Medicine { id: string; name: string; category: string; stock: number; reorder: number; price: number; expiry: string; supplier: string; }
export interface MessageLog { id: string; to: string; template: string; at: string; }
