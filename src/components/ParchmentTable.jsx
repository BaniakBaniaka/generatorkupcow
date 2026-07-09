// Tabela w stylu pergaminu. `columns` to nagłówki, `rows` to tablica wierszy
// (każdy wiersz to tablica komórek), a `footer` – opcjonalna stopka na całą szerokość.
export default function ParchmentTable({ columns, rows, footer }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-amber-900/30 bg-amber-50">
      <table className="min-w-full text-sm">
        <thead className="bg-amber-200/50">
          <tr>
            {columns.map((column, i) => (
              <th key={i} className="px-3 py-2 text-left font-semibold text-amber-900">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? "bg-amber-50" : "bg-amber-100/40"}>
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2 align-middle text-amber-900">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {footer && (
          <tfoot className="bg-amber-200/50">
            <tr>
              <td colSpan={columns.length} className="px-3 py-2 text-right text-amber-900">
                {footer}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
