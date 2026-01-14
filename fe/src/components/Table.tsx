import React from "react";

interface ITableProps {
  tableHeader: string[];
  children: React.ReactNode;
}

export function Table({ tableHeader, children }: ITableProps) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead className="bg-light">
          <tr>
            {tableHeader.map((item, index) => (
              <th key={index} className={`py-3 text-uppercase small fw-bold text-muted`}>
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="border-top-0">{children}</tbody>
      </table>
    </div>
  );
}

interface ITableRowBodyProps {
  children: React.ReactNode;
}
export function TableRowBody({ children }: ITableRowBodyProps) {
  return <tr className="transition-all">{children}</tr>;
}

interface ITableDataProps {
  children: React.ReactNode;
  className?: string;
}
export function TableData({ children, className = "" }: ITableDataProps) {
  return <td className={`py-3 ${className}`}>{children}</td>;
}

interface ITableRow404Props {
  colSpan: number;
  message?: string;
}
export function TableRow404({ colSpan, message = "Data Tidak Ditemukan" }: ITableRow404Props) {
  return (
    <tr>
      <td colSpan={colSpan} className="text-center py-5">
        <div className="text-muted opacity-50">
          <i className="fa-solid fa-folder-open fa-3x mb-3"></i>
          <p className="mb-0 fw-semibold italic">{message}</p>
        </div>
      </td>
    </tr>
  );
}
