import { ReportTemplate, TestResult } from '@/types/report';

export const bloodTestDefaults: TestResult[] = [
  { investigation: 'Hemoglobin (Hb)', result: '', referenceValue: '12.0 - 16.0', unit: 'g/dL' },
  { investigation: 'Total RBC Count', result: '', referenceValue: '4.5 - 5.5', unit: 'million/cumm' },
  { investigation: 'Total WBC Count', result: '', referenceValue: '4000 - 11000', unit: '/cumm' },
  { investigation: 'Platelet Count', result: '', referenceValue: '150000 - 400000', unit: '/cumm' },
  { investigation: 'PCV/Hematocrit', result: '', referenceValue: '36 - 46', unit: '%' },
  { investigation: 'MCV', result: '', referenceValue: '80 - 100', unit: 'fL' },
  { investigation: 'MCH', result: '', referenceValue: '27 - 32', unit: 'pg' },
  { investigation: 'MCHC', result: '', referenceValue: '32 - 36', unit: 'g/dL' },
  { investigation: 'RDW', result: '', referenceValue: '11.5 - 14.5', unit: '%' },
  { investigation: 'Neutrophils', result: '', referenceValue: '40 - 70', unit: '%' },
  { investigation: 'Lymphocytes', result: '', referenceValue: '20 - 40', unit: '%' },
  { investigation: 'Monocytes', result: '', referenceValue: '2 - 8', unit: '%' },
  { investigation: 'Eosinophils', result: '', referenceValue: '1 - 6', unit: '%' },
  { investigation: 'Basophils', result: '', referenceValue: '0 - 1', unit: '%' },
  { investigation: 'ESR', result: '', referenceValue: '0 - 20', unit: 'mm/hr' },
];

export const urineTestDefaults: TestResult[] = [
  { investigation: 'Color', result: '', referenceValue: 'Pale Yellow to Amber', unit: '-' },
  { investigation: 'Appearance', result: '', referenceValue: 'Clear', unit: '-' },
  { investigation: 'Specific Gravity', result: '', referenceValue: '1.005 - 1.030', unit: '-' },
  { investigation: 'pH', result: '', referenceValue: '4.5 - 8.0', unit: '-' },
  { investigation: 'Protein', result: '', referenceValue: 'Nil', unit: '-' },
  { investigation: 'Glucose', result: '', referenceValue: 'Nil', unit: '-' },
  { investigation: 'Ketones', result: '', referenceValue: 'Nil', unit: '-' },
  { investigation: 'Bilirubin', result: '', referenceValue: 'Nil', unit: '-' },
  { investigation: 'Urobilinogen', result: '', referenceValue: 'Normal', unit: '-' },
  { investigation: 'Blood', result: '', referenceValue: 'Nil', unit: '-' },
  { investigation: 'Nitrite', result: '', referenceValue: 'Negative', unit: '-' },
  { investigation: 'Pus Cells', result: '', referenceValue: '0 - 5', unit: '/HPF' },
  { investigation: 'RBCs', result: '', referenceValue: '0 - 2', unit: '/HPF' },
  { investigation: 'Epithelial Cells', result: '', referenceValue: 'Few', unit: '/HPF' },
  { investigation: 'Casts', result: '', referenceValue: 'Nil', unit: '/LPF' },
];

export const thyroidTestDefaults: TestResult[] = [
  { investigation: 'T3 (Triiodothyronine)', result: '', referenceValue: '0.8 - 2.0', unit: 'ng/mL' },
  { investigation: 'T4 (Thyroxine)', result: '', referenceValue: '4.5 - 12.0', unit: 'μg/dL' },
  { investigation: 'TSH (Thyroid Stimulating Hormone)', result: '', referenceValue: '0.4 - 4.0', unit: 'μIU/mL' },
  { investigation: 'Free T3', result: '', referenceValue: '2.3 - 4.2', unit: 'pg/mL' },
  { investigation: 'Free T4', result: '', referenceValue: '0.8 - 1.8', unit: 'ng/dL' },
];

export const lipidTestDefaults: TestResult[] = [
  { investigation: 'Total Cholesterol', result: '', referenceValue: '< 200', unit: 'mg/dL' },
  { investigation: 'Triglycerides', result: '', referenceValue: '< 150', unit: 'mg/dL' },
  { investigation: 'HDL Cholesterol', result: '', referenceValue: '> 40', unit: 'mg/dL' },
  { investigation: 'LDL Cholesterol', result: '', referenceValue: '< 100', unit: 'mg/dL' },
  { investigation: 'VLDL Cholesterol', result: '', referenceValue: '< 30', unit: 'mg/dL' },
  { investigation: 'Total Cholesterol/HDL Ratio', result: '', referenceValue: '< 5.0', unit: '-' },
  { investigation: 'LDL/HDL Ratio', result: '', referenceValue: '< 3.5', unit: '-' },
];

export const liverTestDefaults: TestResult[] = [
  { investigation: 'Bilirubin Total', result: '', referenceValue: '0.2 - 1.2', unit: 'mg/dL' },
  { investigation: 'Bilirubin Direct', result: '', referenceValue: '0.0 - 0.4', unit: 'mg/dL' },
  { investigation: 'Bilirubin Indirect', result: '', referenceValue: '0.2 - 0.8', unit: 'mg/dL' },
  { investigation: 'SGOT (AST)', result: '', referenceValue: '5 - 40', unit: 'U/L' },
  { investigation: 'SGPT (ALT)', result: '', referenceValue: '7 - 56', unit: 'U/L' },
  { investigation: 'Alkaline Phosphatase (ALP)', result: '', referenceValue: '44 - 147', unit: 'U/L' },
  { investigation: 'Total Protein', result: '', referenceValue: '6.0 - 8.3', unit: 'g/dL' },
  { investigation: 'Albumin', result: '', referenceValue: '3.5 - 5.0', unit: 'g/dL' },
  { investigation: 'Globulin', result: '', referenceValue: '2.0 - 3.5', unit: 'g/dL' },
  { investigation: 'A/G Ratio', result: '', referenceValue: '1.0 - 2.5', unit: '-' },
  { investigation: 'GGT', result: '', referenceValue: '9 - 48', unit: 'U/L' },
];

export const kidneyTestDefaults: TestResult[] = [
  { investigation: 'Blood Urea', result: '', referenceValue: '15 - 40', unit: 'mg/dL' },
  { investigation: 'Blood Urea Nitrogen (BUN)', result: '', referenceValue: '7 - 20', unit: 'mg/dL' },
  { investigation: 'Serum Creatinine', result: '', referenceValue: '0.6 - 1.2', unit: 'mg/dL' },
  { investigation: 'Uric Acid', result: '', referenceValue: '3.4 - 7.0', unit: 'mg/dL' },
  { investigation: 'BUN/Creatinine Ratio', result: '', referenceValue: '10 - 20', unit: '-' },
  { investigation: 'eGFR', result: '', referenceValue: '> 90', unit: 'mL/min/1.73m²' },
  { investigation: 'Sodium', result: '', referenceValue: '136 - 145', unit: 'mEq/L' },
  { investigation: 'Potassium', result: '', referenceValue: '3.5 - 5.0', unit: 'mEq/L' },
  { investigation: 'Chloride', result: '', referenceValue: '98 - 106', unit: 'mEq/L' },
  { investigation: 'Calcium', result: '', referenceValue: '8.5 - 10.5', unit: 'mg/dL' },
  { investigation: 'Phosphorus', result: '', referenceValue: '2.5 - 4.5', unit: 'mg/dL' },
];

export const reportTemplates: ReportTemplate[] = [
  {
    type: 'blood',
    title: 'Complete Blood Count (CBC)',
    description: 'Comprehensive blood analysis including RBC, WBC, platelets, and differential count',
    icon: '🩸',
    defaultTests: bloodTestDefaults,
  },
  {
    type: 'urine',
    title: 'Urine Analysis',
    description: 'Complete urine examination including physical, chemical, and microscopic analysis',
    icon: '🧪',
    defaultTests: urineTestDefaults,
  },
  {
    type: 'thyroid',
    title: 'Thyroid Function Test',
    description: 'Thyroid hormone levels including T3, T4, and TSH',
    icon: '🦋',
    defaultTests: thyroidTestDefaults,
  },
  {
    type: 'lipid',
    title: 'Lipid Profile',
    description: 'Complete cholesterol and triglyceride analysis',
    icon: '❤️',
    defaultTests: lipidTestDefaults,
  },
  {
    type: 'liver',
    title: 'Liver Function Test',
    description: 'Comprehensive liver enzyme and protein analysis',
    icon: '🫀',
    defaultTests: liverTestDefaults,
  },
  {
    type: 'kidney',
    title: 'Kidney Function Test',
    description: 'Renal function markers and electrolyte panel',
    icon: '🫘',
    defaultTests: kidneyTestDefaults,
  },
];

export const getTemplateByType = (type: string): ReportTemplate | undefined => {
  return reportTemplates.find(t => t.type === type);
};
