const router = require("express").Router();
const Donation = require("../models/Donation");
const { verifyToken, allowRoles } = require("../middleware/auth");

// Add donation (donor only)
router.post("/", verifyToken, allowRoles("donor"), async (req, res) => {
  try {
    const { foodType, quantity, expiryTime, location } = req.body;
    const donation = new Donation({ donorId: req.user.id, foodType, quantity, expiryTime, location });
    await donation.save();
    res.json({ msg: "Donation added", donation });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

// Get all available donations
router.get("/", verifyToken, async (req, res) => {
  try {
    const donations = await Donation.find().populate("donorId", "name location");
    res.json(donations);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

// Update donation status (volunteer only)
router.put("/:id/status", verifyToken, allowRoles("volunteer"), async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ msg: "Status updated", donation });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;