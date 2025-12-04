import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTemplateByType } from '@/data/reportTemplates';
import { ReportHeader } from '@/components/ReportHeader';
import { ReportTable } from '@/components/ReportTable';
import { ReportFooter } from '@/components/ReportFooter';
import { useReports } from '@/hooks/useReports';
import { generatePDF } from '@/utils/pdfGenerator';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, Download } from 'lucide-react';
import { toast } from 'sonner';
import { LabInfo, PatientInfo, TestResult, ReportType } from '@/types/report';

export default function CreateReport() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { saveReport } = useReports();
  const template = getTemplateByType(type || '');

  const [labInfo, setLabInfo] = useState<LabInfo>({
    name: 'City Diagnostic Laboratory',
    phone: '+91 98765 43210',
    address: '123 Healthcare Avenue, Medical District, City - 400001',
    email: 'contact@citydiagnostics.com',
  });

  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    name: '',
    age: '',
    gender: '',
    sampleId: `LAB${Date.now().toString().slice(-8)}`,
    collectedAt: new Date().toISOString().slice(0, 16),
    reportedAt: new Date().toISOString().slice(0, 16),
    referredBy: '',
  });

  const [results, setResults] = useState<TestResult[]>(
    template?.defaultTests || []
  );
  const [remarks, setRemarks] = useState('');
  const [technicianName, setTechnicianName] = useState('');
  const [doctorName, setDoctorName] = useState('');

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Template not found</p>
      </div>
    );
  }

  const handleSave = () => {
    if (!patientInfo.name) {
      toast.error('Please enter patient name');
      return;
    }

    const report = {
      id: `${type}_${Date.now()}`,
      type: type as ReportType,
      labInfo,
      patientInfo,
      results,
      remarks,
      technicianName,
      doctorName,
      createdAt: new Date().toISOString(),
    };

    saveReport(report);
    toast.success('Report saved successfully!');
    navigate('/');
  };

  const handleDownload = async () => {
    if (!patientInfo.name) {
      toast.error('Please enter patient name before downloading');
      return;
    }

    const filename = `${type}_${patientInfo.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
    await generatePDF('report-preview', filename);
    toast.success('PDF downloaded successfully!');
  };

  return (
    <div className="min-h-screen bg-medical-blush pb-8">
      {/* Top Bar */}
      <div className="bg-card border-b border-border sticky top-0 z-10 no-print">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Templates
          </button>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Report
            </Button>
          </div>
        </div>
      </div>

      {/* Report Preview */}
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 no-print">
          {template.icon} Creating: {template.title}
        </h2>

        <div id="report-preview" className="report-container animate-scale-in">
          <ReportHeader
            labInfo={labInfo}
            patientInfo={patientInfo}
            reportTitle={template.title}
            editable={true}
            onLabInfoChange={setLabInfo}
            onPatientInfoChange={setPatientInfo}
          />
          <ReportTable
            results={results}
            editable={true}
            onResultsChange={setResults}
          />
          <ReportFooter
            remarks={remarks}
            technicianName={technicianName}
            doctorName={doctorName}
            editable={true}
            onRemarksChange={setRemarks}
            onTechnicianChange={setTechnicianName}
            onDoctorChange={setDoctorName}
          />
        </div>
      </div>
    </div>
  );
}
