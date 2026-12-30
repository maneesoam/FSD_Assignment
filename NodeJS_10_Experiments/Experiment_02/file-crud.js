const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "student.txt");

// CREATE
fs.writeFileSync(filePath, "Name: Asha\nCourse: B.Tech CSE\n");
console.log("CREATE: student.txt created.");

// READ
console.log("\nREAD:\n" + fs.readFileSync(filePath, "utf8"));

// UPDATE
fs.appendFileSync(filePath, "Year: Second Year\n");
console.log("UPDATE: student details updated.");
console.log("\nUPDATED CONTENT:\n" + fs.readFileSync(filePath, "utf8"));

// DELETE
fs.unlinkSync(filePath);
console.log("DELETE: student.txt deleted.");
