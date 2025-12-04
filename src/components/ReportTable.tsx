import { TestResult } from '@/types/report';

interface ReportTableProps {
  results: TestResult[];
  editable?: boolean;
  onResultsChange?: (results: TestResult[]) => void;
}

export function ReportTable({ results, editable = false, onResultsChange }: ReportTableProps) {
  const handleResultChange = (index: number, field: keyof TestResult, value: string) => {
    if (onResultsChange) {
      const newResults = [...results];
      newResults[index] = { ...newResults[index], [field]: value };
      onResultsChange(newResults);
    }
  };

  const isAbnormal = (result: string, reference: string): boolean => {
    if (!result || !reference) return false;
    
    const numResult = parseFloat(result);
    if (isNaN(numResult)) return false;

    // Handle ranges like "12.0 - 16.0"
    const rangeMatch = reference.match(/(\d+\.?\d*)\s*-\s*(\d+\.?\d*)/);
    if (rangeMatch) {
      const min = parseFloat(rangeMatch[1]);
      const max = parseFloat(rangeMatch[2]);
      return numResult < min || numResult > max;
    }

    // Handle < comparisons
    const lessThanMatch = reference.match(/<\s*(\d+\.?\d*)/);
    if (lessThanMatch) {
      return numResult >= parseFloat(lessThanMatch[1]);
    }

    // Handle > comparisons
    const greaterThanMatch = reference.match(/>\s*(\d+\.?\d*)/);
    if (greaterThanMatch) {
      return numResult <= parseFloat(greaterThanMatch[1]);
    }

    return false;
  };

  return (
    <div className="px-6 py-4">
      <table className="report-table">
        <thead>
          <tr>
            <th className="w-[40%]">Investigation</th>
            <th className="w-[20%]">Result</th>
            <th className="w-[25%]">Reference Value</th>
            <th className="w-[15%]">Unit</th>
          </tr>
        </thead>
        <tbody>
          {results.map((row, index) => (
            <tr key={index}>
              <td className="font-medium text-foreground">
                {editable ? (
                  <input
                    type="text"
                    value={row.investigation}
                    onChange={(e) => handleResultChange(index, 'investigation', e.target.value)}
                    className="input-field w-full"
                  />
                ) : (
                  row.investigation
                )}
              </td>
              <td className={isAbnormal(row.result, row.referenceValue) ? 'text-destructive font-bold' : ''}>
                {editable ? (
                  <input
                    type="text"
                    value={row.result}
                    onChange={(e) => handleResultChange(index, 'result', e.target.value)}
                    className={`input-field w-full ${isAbnormal(row.result, row.referenceValue) ? 'text-destructive font-bold' : ''}`}
                    placeholder="Enter result"
                  />
                ) : (
                  row.result
                )}
              </td>
              <td className="text-muted-foreground">
                {editable ? (
                  <input
                    type="text"
                    value={row.referenceValue}
                    onChange={(e) => handleResultChange(index, 'referenceValue', e.target.value)}
                    className="input-field w-full"
                  />
                ) : (
                  row.referenceValue
                )}
              </td>
              <td className="text-muted-foreground">
                {editable ? (
                  <input
                    type="text"
                    value={row.unit}
                    onChange={(e) => handleResultChange(index, 'unit', e.target.value)}
                    className="input-field w-full"
                  />
                ) : (
                  row.unit
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
