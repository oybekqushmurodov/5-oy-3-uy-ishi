const { Router } = require("express");
const authRouter = require("./author.routes");
const bookRouter = require("./book.routes");

const mainRouter = Router();
mainRouter.use("/author",authRouter )
mainRouter.use("/books", bookRouter)
module.exports = mainRouter;