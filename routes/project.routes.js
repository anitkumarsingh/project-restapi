const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

/**
 * CREATE
 */
router.post("/", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res
      .status(201)
      .json({ message: "Project created successfully!", results: project });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * READ ALL
 */
router.get("/", async (req, res) => {
  const projects = await Project.find();
  console.log("p", projects);
  res.status(200).json({
    message: "Data fetched successfully!",
    results: projects,
  });
});

/**
 * READ ONE
 */
router.get("/:id", async (req, res) => {
  const project = await Project.findOne({ projectId: req.params.id });
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Data fetched successfully!", results: project });
});

/**
 * UPDATE
 */
router.put("/:id", async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { projectId: req.params.id },
    req.body,
    { new: true }
  );
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Project data updated successfully!", results: project });
});

/**
 * DELETE
 */
router.delete("/:id", async (req, res) => {
  const project = await Project.findOneAndDelete({ projectId: req.params.id });
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
