export function Table({ columns, children }) {
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.label} className={col.align === "right" ? "num" : ""}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function TableRow({ onClick, children }) {
  return (
    <tr className={onClick ? "is-clickable" : ""} onClick={onClick}>
      {children}
    </tr>
  );
}
