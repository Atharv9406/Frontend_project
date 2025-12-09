const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

/* ✅ CREATE PROJECT (IMAGE URL ONLY) */
router.post("/", async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name || !description || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const project = new Project({
      name,
      description,
      image   // ✅ store full URL directly
    });

    await project.save();
    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ✅ GET ALL PROJECTS */
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

/* ✅ DELETE PROJECT */
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
