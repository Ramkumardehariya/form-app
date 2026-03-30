const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();
app.use(express.json());

const PORT = process.env.PORT || 5000;

const {dbConnect} = require("./config/database");
dbConnect();

const originAllow = {
    origin: "http://localhost:5173"
}
app.use(cors(originAllow));

const routes = require("./routes/userRoutes");
app.use("/api/v1", routes);

app.listen(PORT, () => {
    console.log(`Server is running on Port no. ${PORT}`);
})

app.get("/", (req, res) => {
    res.send("Server is running fine");
} ) 