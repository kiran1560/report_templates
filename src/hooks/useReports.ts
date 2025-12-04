import { useState, useEffect } from 'react';
import { ReportData } from '@/types/report';

const STORAGE_KEY = 'lab_reports';

export function useReports() {
  const [reports, setReports] = useState<ReportData[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setReports(JSON.parse(stored));
    }
  }, []);

  const saveReport = (report: ReportData) => {
    const newReports = [...reports, report];
    setReports(newReports);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newReports));
    return report;
  };

  const deleteReport = (id: string) => {
    const newReports = reports.filter(r => r.id !== id);
    setReports(newReports);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newReports));
  };

  const getReport = (id: string) => {
    return reports.find(r => r.id === id);
  };

  return { reports, saveReport, deleteReport, getReport };
}
