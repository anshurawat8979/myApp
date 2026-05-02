const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/", (req, res) => {
res.send("Backend is running ");
});

app.get("/api/message", (req, res) => {
res.json({ message: "Hello from backend" });
});

const PORT = 5000;

app.listen(PORT, () => {
console.log(`Server is running on port http://localhost:${PORT}`);
});
