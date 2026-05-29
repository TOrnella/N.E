const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/sparePart", require("./routes/sparePartRoutes"));
app.use("/api/stockIn", require("./routes/stockInRoutes"));
app.use("/api/stockOut", require("./routes/stockOutRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));