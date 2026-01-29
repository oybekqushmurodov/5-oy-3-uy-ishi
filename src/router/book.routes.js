const { Router } = require("express");
const bookController = require("../controller/book.controller");
const bookRouter = Router()
bookRouter.post("/create", bookController.CREATE_BOOK)
bookRouter.get("/all", bookController.GET_BOOK)
bookRouter.route("/:id")
.delete(bookController.DELETE_BOOK)
.put(bookController.UPDATE_BOOK)

module.exports = bookRouter