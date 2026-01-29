const { Router } = require("express");
const authorController = require("../controller/author.controller");
const authRouter = Router();
authRouter.post("/create",authorController.CREATE_AUTHOR );
authRouter.get("/all", authorController.GET_AUTHOR)
authRouter.route("/:id")
.put(authorController.UPDATE_AUTHOR)
.delete(authorController.DELETE_AUTHOR)
module.exports = authRouter