import { useEffect, useState } from "react";
import axios from "axios";

export default function RoutesPage() {
  const [routes, setRoutes] = useState<any[]>([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:4000/routes");
    setRoutes(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const setBaseline = async (id: number) => {
    await axios.post(`http://localhost:4000/routes/${id}/baseline`);
    fetchData();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Routes</h2>
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Route ID</th>
            <th className="border p-2">Vessel</th>
            <th className="border p-2">Fuel</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">GHG Intensity</th>
            <th className="border p-2">Baseline</th>
          </tr>
        </thead>
        <tbody>
          {routes.map(r => (
            <tr key={r.id} className="border">
              <td className="p-2">{r.routeId}</td>
              <td className="p-2">{r.vesselType}</td>
              <td className="p-2">{r.fuelType}</td>
              <td className="p-2">{r.year}</td>
              <td className="p-2">{r.ghgIntensity}</td>
              <td className="p-2">
                {r.isBaseline ? (
                  "✅"
                ) : (
                  <button
                    onClick={() => setBaseline(r.id)}
                    className="text-blue-600 underline"
                  >
                    Set
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
