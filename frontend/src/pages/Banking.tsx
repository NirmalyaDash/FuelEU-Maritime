import { useEffect, useState } from "react";
import axios from "axios";

export default function BankingPage() {
  const [balance, setBalance] = useState<any>(null);
  const [credits, setCredits] = useState("");

  useEffect(() => {
    axios.get("http://localhost:4000/banking").then((res) => setBalance(res.data));
  }, []);

  const transfer = async () => {
    if (!credits) return;
    await axios.post("http://localhost:4000/banking/transfer", { credits: Number(credits) });
    const res = await axios.get("http://localhost:4000/banking");
    setBalance(res.data);
    setCredits("");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Compliance Banking</h2>
      {balance && (
        <div className="space-y-2 mb-4">
          <p><b>Vessel:</b> {balance.vesselId}</p>
          <p><b>Year:</b> {balance.year}</p>
          <p><b>Available Credits:</b> {balance.availableCredits}</p>
          <p><b>Used Credits:</b> {balance.usedCredits}</p>
          <p><b>Remaining Credits:</b> {balance.remainingCredits}</p>
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Enter credits"
          value={credits}
          onChange={(e) => setCredits(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={transfer} className="bg-blue-500 text-white px-3 py-2 rounded">
          Transfer
        </button>
      </div>
    </div>
  );
}
