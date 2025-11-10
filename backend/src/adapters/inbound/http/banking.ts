import express from "express";
const router = express.Router();

let complianceBalance = {
  vesselId: "V001",
  year: 2025,
  availableCredits: 120.5,
  usedCredits: 45.2,
  remainingCredits: 75.3,
};

// GET current compliance balance
router.get("/", (_, res) => res.json(complianceBalance));

// POST update balance (simulate banking transfer)
router.post("/transfer", (req, res) => {
  const { credits } = req.body;
  if (!credits || isNaN(credits)) {
    return res.status(400).json({ error: "Invalid credit amount" });
  }
  complianceBalance.availableCredits += credits;
  complianceBalance.remainingCredits += credits;
  res.json({
    message: `Transferred ${credits} credits.`,
    updated: complianceBalance,
  });
});

export default router;
