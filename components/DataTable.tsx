// components/DataTable.tsx
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type DataTableProps = {
  data: any[];
};

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  if (data.length === 0) return <p>No data to display.</p>;

  const headers = Object.keys(data[0]);

  return (
    <div className ="bg-black gap-2 overflow-x-scroll">
      <Table >
        <TableHeader >
          <TableRow className="bg-black text-slate-300">
            {headers.map((header) => (
              <TableHead
                key={header}
                className=" px-4 py-2 text-left"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.slice(0,50).map((row, i) => (
            
            <TableRow key={i} className="bg-black text-white">
              {headers.map((header) => (
                <TableCell
                  key={header}
                  className=" px-4 py-2"
                >
                  {row[header]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataTable;
