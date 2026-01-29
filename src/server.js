require("dotenv").config();
const express = require("express");
const { dbConnection } = require("./lib/db.service");
const app = express();
const morgan = require("morgan");
const mainRouter = require("./router/main.routes");
dbConnection().catch(() => process.exit(1)
)
app.use(express.json());
app.use(morgan("dev"));
app.use("/api", mainRouter);

let PORT = process.env.PORT || 3000;
app.listen(PORT , () => console.log(`Server is running on ${PORT}`)
)