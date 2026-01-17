const mongoose = require("mongoose");
const Project = require("./models/Project");

const data = require("./project.json"); // see below

const seedDB = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/projectsdb");

  await Project.deleteMany();

  const projects = data.projects.map((p) => ({
    projectId: p.id,
    name: p.name,
    description: p.description,
    imageUrl: p.imageUrl,
    contractTypeId: p.contractTypeId,
    contractSignedOn: new Date(p.contractSignedOn),
    budget: p.budget,
    isActive: p.isActive,
  }));

  await Project.insertMany(projects);

  console.log("Database seeded successfully");
  process.exit();
};

seedDB();
