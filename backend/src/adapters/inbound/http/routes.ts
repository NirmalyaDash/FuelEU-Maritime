import express from "express";
const router = express.Router();

let routes = [
  { id: 1, routeId: "R001", vesselType: "Container", fuelType: "HFO", year: 2024, ghgIntensity: 91.0, fuelConsumption: 5000, distance: 12000, totalEmissions: 4500, isBaseline: true },
  { id: 2, routeId: "R002", vesselType: "BulkCarrier", fuelType: "LNG", year: 2024, ghgIntensity: 88.0, fuelConsumption: 4800, distance: 11500, totalEmissions: 4200, isBaseline: false },
  { id: 3, routeId: "R003", vesselType: "Tanker", fuelType: "MGO", year: 2024, ghgIntensity: 93.5, fuelConsumption: 5100, distance: 12500, totalEmissions: 4700, isBaseline: false },
  { id: 4, routeId: "R004", vesselType: "RoRo", fuelType: "HFO", year: 2025, ghgIntensity: 89.2, fuelConsumption: 4900, distance: 11800, totalEmissions: 4300, isBaseline: false },
  { id: 5, routeId: "R005", vesselType: "Container", fuelType: "LNG", year: 2025, ghgIntensity: 90.5, fuelConsumption: 4950, distance: 11900, totalEmissions: 4400, isBaseline: false },
];

router.get("/", (_, res) => res.json(routes));

router.post("/:id/baseline", (req, res) => {
  const id = Number(req.params.id);
  routes = routes.map(r => ({ ...r, isBaseline: r.id === id }));
  res.json({ success: true, message: "Baseline set successfully" });
});

router.get("/comparison", (_, res) => {
  const baseline = routes.find(r => r.isBaseline);
  const target = 89.3368;
  const comparison = routes.map(r => {
    const percentDiff = ((r.ghgIntensity / baseline!.ghgIntensity) - 1) * 100;
    const compliant = r.ghgIntensity <= target;
    return { ...r, percentDiff, compliant };
  });
  res.json({ baseline, comparison });
});

export default router;
