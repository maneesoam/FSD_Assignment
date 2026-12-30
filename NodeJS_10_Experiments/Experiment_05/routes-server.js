const http = require("http");
let students = [
  { id: 1, name: "Asha", age: 21 },
  { id: 2, name: "Ravi", age: 22 }
];

const send = (res, code, data) => {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

function getBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => data += chunk);
    req.on("end", () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch (e) { reject(e); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost:3002");
  const parts = url.pathname.split("/").filter(Boolean);

  if (url.pathname === "/students" && req.method === "GET")
    return send(res, 200, students);

  if (url.pathname === "/students" && req.method === "POST") {
    try {
      const body = await getBody(req);
      if (!body.name || !Number.isInteger(body.age))
        return send(res, 400, { message: "name and integer age are required" });
      const student = { id: Date.now(), name: body.name, age: body.age };
      students.push(student);
      return send(res, 201, student);
    } catch { return send(res, 400, { message: "Invalid JSON body" }); }
  }

  if (parts[0] === "students" && parts[1] && req.method === "PUT") {
    try {
      const student = students.find(s => s.id === Number(parts[1]));
      if (!student) return send(res, 404, { message: "Student not found" });
      const body = await getBody(req);
      if (body.name !== undefined) student.name = body.name;
      if (body.age !== undefined) student.age = body.age;
      return send(res, 200, student);
    } catch { return send(res, 400, { message: "Invalid JSON body" }); }
  }

  if (parts[0] === "students" && parts[1] && req.method === "DELETE") {
    const index = students.findIndex(s => s.id === Number(parts[1]));
    if (index < 0) return send(res, 404, { message: "Student not found" });
    const deleted = students.splice(index, 1)[0];
    return send(res, 200, { message: "Student deleted", deleted });
  }
  return send(res, 404, { message: "Route not found" });
});
server.listen(3002, () => console.log("CRUD routes: http://localhost:3002"));
