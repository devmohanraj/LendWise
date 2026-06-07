function Table({ columns, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-sm">
        <thead className="bg-zinc-50 dark:bg-zinc-900">
          <tr>
            {columns.map((column) => (
              <th
                className="border-b border-zinc-200 px-5 py-4 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 first:rounded-tl-2xl last:rounded-tr-2xl dark:border-zinc-800 dark:text-zinc-400"
                key={column}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {children}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
