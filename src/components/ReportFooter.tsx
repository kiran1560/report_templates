interface ReportFooterProps {
  remarks: string;
  technicianName: string;
  doctorName: string;
  editable?: boolean;
  onRemarksChange?: (remarks: string) => void;
  onTechnicianChange?: (name: string) => void;
  onDoctorChange?: (name: string) => void;
}

export function ReportFooter({
  remarks,
  technicianName,
  doctorName,
  editable = false,
  onRemarksChange,
  onTechnicianChange,
  onDoctorChange,
}: ReportFooterProps) {
  return (
    <div className="px-6 pb-6">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-medical-pink-dark mb-2">Remarks / Comments:</h3>
        {editable ? (
          <textarea
            value={remarks}
            onChange={(e) => onRemarksChange?.(e.target.value)}
            className="w-full border border-border rounded-lg p-3 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            placeholder="Enter remarks or comments..."
          />
        ) : (
          <div className="border border-border rounded-lg p-3 min-h-[60px] text-sm">
            {remarks || 'No remarks'}
          </div>
        )}
      </div>

      <div className="border-t-2 border-border pt-6">
        <div className="flex justify-between items-end">
          <div className="text-center">
            <div className="h-16 flex items-end justify-center">
              {editable ? (
                <input
                  type="text"
                  value={technicianName}
                  onChange={(e) => onTechnicianChange?.(e.target.value)}
                  className="text-center border-b border-dashed border-muted-foreground bg-transparent focus:outline-none focus:border-primary"
                  placeholder="Enter name"
                />
              ) : (
                <span className="font-medium">{technicianName}</span>
              )}
            </div>
            <div className="signature-line mt-2 w-48">
              <p className="text-muted-foreground">Medical Lab Technician</p>
            </div>
          </div>

          <div className="text-center">
            <div className="h-16 flex items-end justify-center">
              {editable ? (
                <input
                  type="text"
                  value={doctorName}
                  onChange={(e) => onDoctorChange?.(e.target.value)}
                  className="text-center border-b border-dashed border-muted-foreground bg-transparent focus:outline-none focus:border-primary"
                  placeholder="Enter name"
                />
              ) : (
                <span className="font-medium">{doctorName}</span>
              )}
            </div>
            <div className="signature-line mt-2 w-48">
              <p className="text-muted-foreground">Pathologist / Doctor</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border text-center text-xs text-muted-foreground">
          <p>This is a computer generated report. Please consult your physician for interpretation.</p>
          <p className="mt-1">*** End of Report ***</p>
        </div>
      </div>
    </div>
  );
}
