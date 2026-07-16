const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/users", require("./routes/userRoutes"));
app.use("/candidates", require("./routes/candidateRoutes"));

app.get("/", (req, res) => {
  res.send("Online Voting System Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
