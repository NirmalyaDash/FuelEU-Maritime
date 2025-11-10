import { useEffect, useState } from "react";
import axios from "axios";

export default function PoolingPage() {
  const [pool, setPool] = useState<any>(null);
  const [form, setForm] = useState({ id: "", name: "", type: "", compliance: "" });

  useEffect(() => {
    axios.get("http://localhost:4000/pooling").then((res) => setPool(res.data));
  }, []);

  const addVessel = async () => {
    if (!form.id || !form.name) return;
    await axios.post("http://localhost:4000/pooling/add", {
      ...form,
      compliance: Number(form.compliance),
    });
    const res = await axios.get("http://localhost:4000/pooling");
    setPool(res.data);
    setForm({ id: "", name: "", type: "", compliance: "" });
  };

  const removeVessel = async (id: string) => {
    await axios.delete(`http://localhost:4000/pooling/${id}`);
    const res = await axios.get("http://localhost:4000/pooling");
    setPool(res.data);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Pooling Management</h2>
      {pool && (
        <>
          <p className="mb-2"><b>Pool ID:</b> {pool.poolId}</p>
          <table className="w-full border mb-4">
            <thead className="bg-gray-100">
              <tr>
                <th>ID</th><th>Name</th><th>Type</th><th>Compliance</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pool.vessels.map((v: any) => (
                <tr key={v.id} className="border">
                  <td>{v.id}</td>
                  <td>{v.name}</td>
                  <td>{v.type}</td>
                  <td>{v.compliance}</td>
                  <td>
                    <button onClick={() => removeVessel(v.id)} className="text-red-600">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex gap-2">
            <input className="border p-2" placeholder="ID" value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })} />
            <input className="border p-2" placeholder="Name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="border p-2" placeholder="Type" value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })} />
            <input className="border p-2" placeholder="Compliance %" value={form.compliance}
              onChange={(e) => setForm({ ...form, compliance: e.target.value })} />
            <button onClick={addVessel} className="bg-green-500 text-white px-3 py-2 rounded">
              Add Vessel
            </button>
          </div>
        </>
      )}
    </div>
  );
}
