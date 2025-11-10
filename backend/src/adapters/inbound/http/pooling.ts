import express from "express";
const router = express.Router();

let pool = {
  poolId: "POOL-2025-01",
  vessels: [
    { id: "V001", name: "EverBlue", type: "Container", compliance: 90.5 },
    { id: "V002", name: "OceanStar", type: "Tanker", compliance: 88.0 },
  ],
};

// GET all pooled vessels
router.get("/", (_, res) => res.json(pool));

// POST add vessel
router.post("/add", (req, res) => {
  const { id, name, type, compliance } = req.body;
  if (!id || !name) return res.status(400).json({ error: "Missing fields" });
  pool.vessels.push({ id, name, type, compliance });
  res.json({ message: "Vessel added", pool });
});

// DELETE vessel
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  pool.vessels = pool.vessels.filter((v) => v.id !== id);
  res.json({ message: `Vessel ${id} removed`, pool });
});

export default router;
