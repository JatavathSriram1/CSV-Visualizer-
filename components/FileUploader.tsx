import React from "react";
import Papa, { ParseResult } from "papaparse";

export type CSVRow = {
  [key: string]: string;
};

type Props = {
  onComplete: (data: CSVRow[]) => void;
};

const FileUploader: React.FC<Props> = ({ onComplete }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<CSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: ParseResult<CSVRow>) => {
        onComplete(results.data.filter(row => Object.keys(row).length > 0)); // Optional: filter out empty rows
      },
      error: (err) => {
        console.error("CSV Parsing Error:", err);
      },
    });
  };

  return (
    <div>
      <input type="file" accept=".csv" onChange={handleChange} />
    </div>
  );
};

export default FileUploader;
