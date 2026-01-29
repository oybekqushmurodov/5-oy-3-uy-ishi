const { globalError, ClientError } = require("shokhijakhon-error-handler");
const AuthorModel = require("../models/Author.model");
const { isValidObjectId } = require("mongoose");
const BookModel = require("../models/Book.model");

module.exports = {
  async CREATE_AUTHOR(req, res) {
    try {
      let newUser = req.body;
      let insertAuthor = await AuthorModel.create(newUser);
      return res
        .status(201)
        .json({ message: "Author succesfully created", status: 201 });
    } catch (err) {
      return globalError(err, res);
    }
  },
  async GET_AUTHOR(req, res) {
    try {
      let authors = await AuthorModel.find();
      return res.json(authors);
    } catch (err) {
      return globalError(err, res);
    }
  },
  async UPDATE_AUTHOR(req, res) {
    try {
      let { id } = req.params;
      let findAuthor = await AuthorModel.findById(id);
      if (!isValidObjectId(id)) throw new ClientError("Invalid id", 400);
      await findAuthor.updateOne(req.body);
      res.json({ message: "Author succesfully updated" });
    } catch (err) {
      return globalError(err, res);
    }
  },
    async DELETE_AUTHOR(req, res) {
    try {
      let { id } = req.params;
      let findAuthor = await AuthorModel.findById(id);
      if (!isValidObjectId(id)) throw new ClientError("Invalid id", 400);
      await BookModel.deleteMany({author: id})
      await findAuthor.deleteOne();
      res.json({ message: "Author succesfully deleted" });
    } catch (err) {
      return globalError(err, res);
    }
  }
};