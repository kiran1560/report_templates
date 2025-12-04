import { ReportTemplate } from '@/types/report';

interface TemplateCardProps {
  template: ReportTemplate;
  onClick: () => void;
}

export function TemplateCard({ template, onClick }: TemplateCardProps) {
  return (
    <div className="template-card" onClick={onClick}>
      <div className="template-card-header">
        <span className="text-6xl">{template.icon}</span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-2">{template.title}</h3>
        <p className="text-sm text-muted-foreground">{template.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-primary font-medium uppercase tracking-wide">
            {template.defaultTests.length} Parameters
          </span>
          <span className="text-primary text-sm font-medium">Create Report →</span>
        </div>
      </div>
    </div>
  );
}
