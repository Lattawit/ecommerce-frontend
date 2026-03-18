export default function Table({ columns, data }) {
  return (
    <table className="w-full bg-white shadow rounded">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} className="p-2 border">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="text-center">
            {Object.values(row).map((val, idx) => (
              <td key={idx} className="p-2 border">
                {val}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}