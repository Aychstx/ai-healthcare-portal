import type { Appointment, Bill, Doctor, LabReport, Medicine, Patient } from './types';

// Clearly-labelled sample data for the live demo. No real patient records.
export const seedPatients: Patient[] = [
  { id: 'p1', name: 'Fatima Noor', phone: '0300-1234567', age: 54, gender: 'Female', city: 'Rawalpindi', condition: 'Type 2 Diabetes', doctor: 'Dr. Amina Shah', ward: 'Medical Ward A', status: 'Admitted', risk: 'High', admitted: '2026-12-29' },
  { id: 'p2', name: 'Ahmed Raza', phone: '0321-9876543', age: 67, gender: 'Male', city: 'Islamabad', condition: 'Cardiac monitoring', doctor: 'Dr. Bilal Khan', ward: 'CCU', status: 'Emergency', risk: 'Critical', admitted: '2027-01-01' },
  { id: 'p3', name: 'Zainab Tariq', phone: '0333-4567890', age: 29, gender: 'Female', city: 'Lahore', condition: 'Antenatal care', doctor: 'Dr. Sana Iqbal', ward: 'OPD Clinic 2', status: 'OPD', risk: 'Low', admitted: '2027-01-01' },
  { id: 'p4', name: 'Usman Ghani', phone: '0345-1122334', age: 41, gender: 'Male', city: 'Karachi', condition: 'Post-surgery recovery', doctor: 'Dr. Omar Farooq', ward: 'Surgical Ward B', status: 'Admitted', risk: 'Moderate', admitted: '2026-12-30' },
  { id: 'p5', name: 'Maryam Aslam', phone: '0312-3344556', age: 12, gender: 'Female', city: 'Peshawar', condition: 'Asthma review', doctor: 'Dr. Hira Naveed', ward: 'Paediatrics', status: 'Follow-up', risk: 'Moderate', admitted: '2026-12-28' },
  { id: 'p6', name: 'Hassan Javed', phone: '0301-7788990', age: 73, gender: 'Male', city: 'Multan', condition: 'Hypertension', doctor: 'Dr. Amina Shah', ward: 'Medical Ward A', status: 'Discharged', risk: 'Low', admitted: '2026-12-26' },
];

export const seedDoctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Amina Shah', specialty: 'Internal Medicine', phone: '0300-5550101', fee: 3500, patientsToday: 18, rating: 4.9, room: 'Room 104', status: 'Available' },
  { id: 'd2', name: 'Dr. Bilal Khan', specialty: 'Cardiology', phone: '0300-5550102', fee: 6000, patientsToday: 14, rating: 4.8, room: 'CCU / Room 201', status: 'Available' },
  { id: 'd3', name: 'Dr. Sana Iqbal', specialty: 'Gynaecology', phone: '0300-5550103', fee: 4500, patientsToday: 16, rating: 5.0, room: 'OPD Clinic 2', status: 'Available' },
  { id: 'd4', name: 'Dr. Omar Farooq', specialty: 'General Surgery', phone: '0300-5550104', fee: 7000, patientsToday: 7, rating: 4.7, room: 'OT-2', status: 'In Surgery' },
  { id: 'd5', name: 'Dr. Hira Naveed', specialty: 'Paediatrics', phone: '0300-5550105', fee: 3000, patientsToday: 21, rating: 4.9, room: 'Paeds OPD', status: 'Available' },
  { id: 'd6', name: 'Dr. Kamran Aziz', specialty: 'Orthopaedics', phone: '0300-5550106', fee: 5000, patientsToday: 0, rating: 4.6, room: 'Room 118', status: 'Off Duty' },
];

export const seedAppointments: Appointment[] = [
  { id: 'a1', patient: 'Zainab Tariq', doctor: 'Dr. Sana Iqbal', date: '2027-01-01', time: '10:30', type: 'Consultation', priority: 'Routine', status: 'Checked In' },
  { id: 'a2', patient: 'Fatima Noor', doctor: 'Dr. Amina Shah', date: '2027-01-01', time: '11:00', type: 'Lab Review', priority: 'Urgent', status: 'Scheduled' },
  { id: 'a3', patient: 'Ahmed Raza', doctor: 'Dr. Bilal Khan', date: '2027-01-01', time: '12:00', type: 'Procedure', priority: 'Emergency', status: 'Scheduled' },
  { id: 'a4', patient: 'Maryam Aslam', doctor: 'Dr. Hira Naveed', date: '2027-01-02', time: '09:30', type: 'Follow-up', priority: 'Routine', status: 'Scheduled' },
  { id: 'a5', patient: 'Hassan Javed', doctor: 'Dr. Amina Shah', date: '2027-01-02', time: '13:00', type: 'Telehealth', priority: 'Routine', status: 'Scheduled' },
  { id: 'a6', patient: 'Usman Ghani', doctor: 'Dr. Omar Farooq', date: '2026-12-31', time: '15:00', type: 'Follow-up', priority: 'Routine', status: 'Completed' },
];

export const seedReports: LabReport[] = [
  { id: 'r1', patient: 'Fatima Noor', test: 'HbA1c', category: 'Diabetes', result: '9.4% (target < 7%)', flag: 'Abnormal', date: '2027-01-01', status: 'Ready' },
  { id: 'r2', patient: 'Ahmed Raza', test: 'Troponin I', category: 'Cardiac', result: '0.42 ng/mL', flag: 'Critical', date: '2027-01-01', status: 'Ready' },
  { id: 'r3', patient: 'Zainab Tariq', test: 'Obstetric Ultrasound', category: 'Imaging', result: 'Normal growth, 24 weeks', flag: 'Normal', date: '2027-01-01', status: 'Reviewed' },
  { id: 'r4', patient: 'Usman Ghani', test: 'CBC', category: 'Blood', result: 'WBC slightly raised', flag: 'Borderline', date: '2026-12-31', status: 'Reviewed' },
  { id: 'r5', patient: 'Maryam Aslam', test: 'Spirometry', category: 'Pathology', result: 'Awaiting sample', flag: 'Normal', date: '2027-01-02', status: 'Pending' },
  { id: 'r6', patient: 'Hassan Javed', test: 'Lipid Profile', category: 'Blood', result: 'LDL 118 mg/dL', flag: 'Borderline', date: '2026-12-30', status: 'Reviewed' },
];

export const seedBills: Bill[] = [
  { id: 'b1', patient: 'Ahmed Raza', item: 'CCU stay + cardiac procedure', amount: 185000, paid: 60000, method: 'Insurance', due: '2027-01-05', status: 'Partial' },
  { id: 'b2', patient: 'Fatima Noor', item: 'Medical ward + labs', amount: 68500, paid: 68500, method: 'Card', due: '2027-01-02', status: 'Paid' },
  { id: 'b3', patient: 'Usman Ghani', item: 'Surgery package', amount: 240000, paid: 120000, method: 'Card', due: '2026-12-31', status: 'Overdue' },
  { id: 'b4', patient: 'Zainab Tariq', item: 'Antenatal consultation + ultrasound', amount: 9500, paid: 9500, method: 'EasyPaisa', due: '2027-01-01', status: 'Paid' },
  { id: 'b5', patient: 'Maryam Aslam', item: 'Paeds consultation + spirometry', amount: 6500, paid: 0, method: 'Cash', due: '2027-01-03', status: 'Pending' },
];

export const seedMedicines: Medicine[] = [
  { id: 'm1', name: 'Insulin Glargine 100 IU/mL', category: 'Diabetes', stock: 42, reorder: 50, price: 2850, expiry: '2027-08-31', supplier: 'PharmaLink Distributors' },
  { id: 'm2', name: 'Aspirin 75 mg (100 tabs)', category: 'Cardiac', stock: 320, reorder: 100, price: 450, expiry: '2028-03-31', supplier: 'MedSupply Pakistan' },
  { id: 'm3', name: 'Salbutamol Inhaler 100 mcg', category: 'Respiratory', stock: 18, reorder: 40, price: 780, expiry: '2027-05-31', supplier: 'PharmaLink Distributors' },
  { id: 'm4', name: 'Paracetamol 500 mg (100 tabs)', category: 'General', stock: 540, reorder: 150, price: 320, expiry: '2028-01-31', supplier: 'MedSupply Pakistan' },
  { id: 'm5', name: 'Atorvastatin 20 mg (30 tabs)', category: 'Cardiac', stock: 96, reorder: 60, price: 1150, expiry: '2027-11-30', supplier: 'CarePharm' },
  { id: 'm6', name: 'Ceftriaxone 1 g Injection', category: 'Antibiotic', stock: 0, reorder: 80, price: 620, expiry: '2027-09-30', supplier: 'CarePharm' },
];
