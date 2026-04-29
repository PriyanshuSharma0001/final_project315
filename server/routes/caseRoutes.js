const router = require("express").Router();
const Case = require("../models/Case");
const auth = require("../middleware/auth");

// CREATE CASE
router.post("/", async (req, res) => {
  const newCase = new Case(req.body);
  await newCase.save();
  res.json(newCase);
});

// GET ALL CASES (Protected)
router.get("/", auth, async (req, res) => {
  const cases = await Case.find();
  res.json(cases);
});

// UPDATE STATUS (Protected)
router.put("/:id", auth, async (req, res) => {
  const updated = await Case.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

module.exports = router;
