"use client";
import { useMemo, useState } from 'react';

type Column<T> = {
  key: keyof T;
  header: string;
  render?: (row: T) => React.ReactNode;
};

export function DataTable<T extends { id: string }>({
  data,
  columns,
}: {
  data: T[];
  columns: Column<T>[];
}) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    if (!query) return data;
    return data.filter(row => JSON.stringify(row).toLowerCase().includes(query.toLowerCase()));
  }, [data, query]);

  return (
    <div className="space-y-3">
      <input
        className="w-full border rounded p-2"
        placeholder="Search..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={String(col.key)} className="text-left p-2 border-b">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} className="odd:bg-gray-50">
                {columns.map(col => (
                  <td key={String(col.key)} className="p-2 align-top border-b">
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



