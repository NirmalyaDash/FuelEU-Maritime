import { useEffect, useState } from "react";
import axios from "axios";

export default function ComparePage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    axios.get("http://localhost:4000/routes/comparison").then(res => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Comparison</h2>
      <p className="mb-2">Baseline: {data.baseline?.routeId}</p>
      <table className="border w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Route</th>
            <th className="border p-2">% Difference</th>
            <th className="border p-2">Compliant</th>
          </tr>
        </thead>
        <tbody>
          {data.comparison.map((r: any) => (
            <tr key={r.id} className="border">
              <td className="p-2">{r.routeId}</td>
              <td className="p-2">{r.percentDiff.toFixed(2)}%</td>
              <td className="p-2">{r.compliant ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
