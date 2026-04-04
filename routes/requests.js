const router = require("express").Router();
const Request = require("../models/Request");
const Donation = require("../models/Donation");
const { verifyToken, allowRoles } = require("../middleware/auth");

// NGO requests a donation
router.post("/", verifyToken, allowRoles("ngo"), async (req, res) => {
  try {
    const { donationId } = req.body;

    const donation = await Donation.findById(donationId);
    if (!donation || donation.status !== "available")
      return res.status(400).json({ msg: "Donation not available" });

    const request = new Request({ donationId, ngoId: req.user.id });
    await request.save();

    donation.status = "requested";
    await donation.save();

    res.json({ msg: "Request placed", request });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

// Get all requests
router.get("/", verifyToken, async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("donationId")
      .populate("ngoId", "name email");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;