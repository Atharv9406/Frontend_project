const express = require("express");
const Client = require("../models/Client");

const router = express.Router();

/* ✅ CREATE CLIENT (IMAGE URL ONLY) */
router.post("/", async (req, res) => {
  try {
    const { name, description, designation, image } = req.body;

    if (!name || !description || !designation || !image) {
      return res.status(400).json({ message: "All fields required" });
    }

    const client = new Client({
      name,
      description,
      designation,
      image   // ✅ store full URL directly
    });

    await client.save();
    res.json(client);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ✅ GET ALL CLIENTS */
router.get("/", async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

/* ✅ DELETE CLIENT */
router.delete("/:id", async (req, res) => {
  try {
    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: "Client deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
