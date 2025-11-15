// ExcelViewer.jsx
import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import PropTypes from "prop-types";

export default function ExcelViewer({ fileProp }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fileProp) {
      setData([]);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        let arrayBuffer;

        // If parent passed a URL (string), fetch it
        if (typeof fileProp === "string") {
          const res = await fetch(fileProp);
          if (!res.ok) throw new Error(`Failed to fetch file: ${res.status}`);
          arrayBuffer = await res.arrayBuffer();
        } else if (fileProp instanceof File) {
          // If parent passed a File object (from input), read it
          arrayBuffer = await fileProp.arrayBuffer();
        } else {
          throw new Error("fileProp must be a string URL or a File object");
        }

        if (cancelled) return;

        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" });
        if (!cancelled) setData(jsonData);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [fileProp]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Data</h2>

      {loading && <p className="text-gray-600">Loading Excel data...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      {!loading && !error && data.length === 0 && (
        <p className="text-gray-600">No data to display.</p>
      )}

      {!loading && !error && data.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                {Object.keys(data[0]).map((h) => (
                  <th
                    key={h}
                    className="px-6 py-4 text-left font-bold text-black uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-b border-gray-300">
                  {Object.values(row).map((val, j) => (
                    <td key={j} className="px-6 py-4 text-gray-900">
                      {String(val)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

ExcelViewer.propTypes = {
  // fileProp: can be a URL string (imported via ?url) or a File object from input
  fileProp: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)]),
};
