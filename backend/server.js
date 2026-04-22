const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
let student = {
  id: 1,
  name: "D.HARSHITA",
  email: "24wh1a05w5@bvrithyderabad.edu.in",
  phone: "+91 9030293421",
  major: "Computer Science",
  year: "Junior",
  gpa: "8.3",
  address: "123 Campus Drive, Springfield, IL 62701",
  bio: "Passionate about software development and machine learning.",
};
app.get("/api/student", (req, res) => {
  res.json(student);
});
app.put("/api/student", (req, res) => {
  student = { ...student, ...req.body };
  res.json(student);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
