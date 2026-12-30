require("dotenv").config();
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
let students;

app.get("/", (req, res) => res.send("Student REST API is running."));

app.post("/students", async (req, res) => {
  try {
    const { name, age, course } = req.body;
    if (!name || !Number.isInteger(age) || !course)
      return res.status(400).json({message:"name, integer age, and course are required"});
    const result = await students.insertOne({name, age, course});
    res.status(201).json(await students.findOne({_id:result.insertedId}));
  } catch (e) { res.status(500).json({message:"Failed to add student", error:e.message}); }
});

app.get("/students", async (req, res) => {
  try { res.json(await students.find().toArray()); }
  catch (e) { res.status(500).json({message:"Failed to fetch students", error:e.message}); }
});

app.put("/students/:id", async (req, res) => {
  try {
    const {id} = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({message:"Invalid student ID"});
    const updates = {};
    for (const field of ["name","age","course"])
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    if (!Object.keys(updates).length)
      return res.status(400).json({message:"Provide at least one field to update"});
    const filter = {_id:new ObjectId(id)};
    const result = await students.updateOne(filter, {$set:updates});
    if (!result.matchedCount) return res.status(404).json({message:"Student not found"});
    res.json(await students.findOne(filter));
  } catch (e) { res.status(500).json({message:"Failed to update student", error:e.message}); }
});

app.delete("/students/:id", async (req, res) => {
  try {
    const {id} = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({message:"Invalid student ID"});
    const result = await students.deleteOne({_id:new ObjectId(id)});
    if (!result.deletedCount) return res.status(404).json({message:"Student not found"});
    res.json({message:"Student deleted successfully"});
  } catch (e) { res.status(500).json({message:"Failed to delete student", error:e.message}); }
});

async function start() {
  const client = new MongoClient(URI);
  try {
    await client.connect();
    students = client.db("studentDB").collection("students");
    app.listen(PORT, () => console.log(`Student API running at http://localhost:${PORT}`));
  } catch (e) {
    console.error("MongoDB connection failed:", e.message);
    process.exit(1);
  }
}
start();
