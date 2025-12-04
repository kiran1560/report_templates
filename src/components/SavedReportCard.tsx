import { ReportData } from '@/types/report';
import { Trash2, Eye, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SavedReportCardProps {
  report: ReportData;
  onView: () => void;
  onDelete: () => void;
  onDownload: () => void;
}

export function SavedReportCard({ report, onView, onDelete, onDownload }: SavedReportCardProps) {
  const typeLabels: Record<string, string> = {
    blood: 'Blood Test (CBC)',
    urine: 'Urine Analysis',
    thyroid: 'Thyroid Function',
    lipid: 'Lipid Profile',
    liver: 'Liver Function',
    kidney: 'Kidney Function',
  };

  // const typeIcons: Record<string, string> = {
  //   blood: '🩸',
  //   urine: '🧪',
  //   thyroid: '🦋',
  //   lipid: '❤️',
  //   liver: '🫀',
  //   kidney: '🫘',
  // };

  return (
    <div className="bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* <span className="text-3xl">{typeIcons[report.type]}</span> */}
          <div>
            <h3 className="font-semibold text-foreground">{report.patientInfo.name}</h3>
            <p className="text-sm text-muted-foreground">{typeLabels[report.type]}</p>
          </div>
        </div>
        <span className="text-xs text-muted-foreground">
          {new Date(report.createdAt).toLocaleDateString()}
        </span>
      </div>
      
      <div className="mt-3 text-xs text-muted-foreground">
        <p>Sample ID: {report.patientInfo.sampleId}</p>
        <p>Age/Gender: {report.patientInfo.age} / {report.patientInfo.gender}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="outline" size="sm" onClick={onView} className="flex-1">
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button variant="outline" size="sm" onClick={onDownload}>
          <Download className="w-4 h-4" />
        </Button>
        <Button variant="destructive" size="sm" onClick={onDelete}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
