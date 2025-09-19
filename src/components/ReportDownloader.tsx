'use client';

interface Props {
  report: { csv_data: string; summary: any; report: any[] };
  mode: 'analyze' | 'migrate';
}

export default function ReportDownloader({ report, mode }: Props) {
  const filename = `${mode}_output.csv`;

  const summary =
    mode === 'analyze'
      ? `Convertible: ${report.summary?.Convertible ?? 0}, Not Directly Convertible: ${
          report.summary?.['Not Directly Convertible'] ?? 0
        }`
      : `Loaded: ${report.summary?.Loaded ?? 0}, Not Loaded: ${
          report.summary?.['Not Loaded'] ?? 0
        }`;

  const hasRows = Array.isArray(report.report) && report.report.length > 0;

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold">{mode.toUpperCase()} Report</h3>
      <p className="my-2">{summary}</p>

      {/* Table */}
      {hasRows ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border">
            <thead>
              <tr>
                {Object.keys(report.report[0]).map((key) => (
                  <th key={key} className="border p-2">
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {report.report.map((row, idx) => (
                <tr key={idx}>
                  {Object.values(row).map((value, i) => (
                    <td key={i} className="border p-2">
                      {String(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-red-500">No report data available</p>
      )}

      {/* Download Link */}
      <a
        href={`data:text/csv;charset=utf-8,${encodeURIComponent(report.csv_data || '')}`}
        download={filename}
        className="mt-4 inline-block rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
      >
        Download {mode} Report
      </a>
    </div>
  );
}
