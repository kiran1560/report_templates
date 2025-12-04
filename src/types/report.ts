export interface LabInfo {
  name: string;
  phone: string;
  address: string;
  email: string;
}

export interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  sampleId: string;
  collectedAt: string;
  reportedAt: string;
  referredBy: string;
}

export interface TestResult {
  investigation: string;
  result: string;
  referenceValue: string;
  unit: string;
}

export interface ReportData {
  id: string;
  type: ReportType;
  labInfo: LabInfo;
  patientInfo: PatientInfo;
  results: TestResult[];
  remarks: string;
  technicianName: string;
  doctorName: string;
  createdAt: string;
}

export type ReportType = 'blood' | 'urine' | 'thyroid' | 'lipid' | 'liver' | 'kidney';

export interface ReportTemplate {
  type: ReportType;
  title: string;
  description: string;
  icon: string;
  defaultTests: TestResult[];
}
