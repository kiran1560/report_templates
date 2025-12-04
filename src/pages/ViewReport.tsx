import { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useReports } from '@/hooks/useReports';
import { getTemplateByType } from '@/data/reportTemplates';
import { ReportHeader } from '@/components/ReportHeader';
import { ReportTable } from '@/components/ReportTable';
import { ReportFooter } from '@/components/ReportFooter';
import { generatePDF } from '@/utils/pdfGenerator';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { toast } from 'sonner';

export default function ViewReport() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { getReport } = useReports();
  const report = getReport(id || '');

  useEffect(() => {
    if (searchParams.get('download') === 'true' && report) {
      setTimeout(() => {
        handleDownload();
      }, 500);
    }
  }, [searchParams, report]);

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg mb-4">Report not found</p>
          <Button onClick={() => navigate('/')}>Go Back</Button>
        </div>
      </div>
    );
  }

  const template = getTemplateByType(report.type);

  const handleDownload = async () => {
    const filename = `${report.type}_${report.patientInfo.name.replace(/\s+/g, '_')}_${report.createdAt.slice(0, 10)}.pdf`;
    await generatePDF('report-view', filename);
    toast.success('PDF downloaded successfully!');
  };

  const handlePrint = () => {
    window.print();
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
            Back to Reports
          </button>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Report View */}
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 no-print">
          {template?.icon} {template?.title} Report
        </h2>

        <div id="report-view" className="report-container animate-scale-in">
          <ReportHeader
            labInfo={report.labInfo}
            patientInfo={report.patientInfo}
            reportTitle={template?.title || 'Lab Report'}
          />
          <ReportTable results={report.results} />
          <ReportFooter
            remarks={report.remarks}
            technicianName={report.technicianName}
            doctorName={report.doctorName}
          />
        </div>
      </div>
    </div>
  );
}
