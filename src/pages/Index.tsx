import { useState } from 'react';
import { reportTemplates } from '@/data/reportTemplates';
import { TemplateCard } from '@/components/TemplateCard';
import { SavedReportCard } from '@/components/SavedReportCard';
import { useReports } from '@/hooks/useReports';
import { useNavigate } from 'react-router-dom';
import { generatePDF } from '@/utils/pdfGenerator';
import { FileText, Plus } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { reports, deleteReport, getReport } = useReports();
  const [activeTab, setActiveTab] = useState<'templates' | 'reports'>('templates');

  const handleTemplateClick = (type: string) => {
    navigate(`/create/${type}`);
  };

  const handleViewReport = (id: string) => {
    navigate(`/view/${id}`);
  };

  const handleDownloadReport = async (id: string) => {
    const report = getReport(id);
    if (report) {
      navigate(`/view/${id}?download=true`);
    }
  };

  return (
    <div className="min-h-screen bg-medical-blush">
      {/* Header */}
      <header className="bg-gradient-to-r from-medical-pink to-medical-rose text-primary-foreground py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Lab Report Generator</h1>
          </div>
          <p className="text-primary-foreground/80">Create professional medical test reports with ease</p>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('templates')}
              className={`py-4 px-2 font-medium transition-colors relative ${
                activeTab === 'templates'
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Choose Template
              </span>
              {activeTab === 'templates' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-4 px-2 font-medium transition-colors relative ${
                activeTab === 'reports'
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Saved Reports
                {reports.length > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                    {reports.length}
                  </span>
                )}
              </span>
              {activeTab === 'reports' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === 'templates' ? (
          <div className="animate-fade-in">
            <h2 className="text-xl font-semibold text-foreground mb-6">Select a Test Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reportTemplates.map((template) => (
                <TemplateCard
                  key={template.type}
                  template={template}
                  onClick={() => handleTemplateClick(template.type)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <h2 className="text-xl font-semibold text-foreground mb-6">Your Saved Reports</h2>
            {reports.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">No reports saved yet.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Create a report from the templates above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reports.map((report) => (
                  <SavedReportCard
                    key={report.id}
                    report={report}
                    onView={() => handleViewReport(report.id)}
                    onDelete={() => deleteReport(report.id)}
                    onDownload={() => handleDownloadReport(report.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>Lab Report Generator - Professional Medical Report Templates</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
