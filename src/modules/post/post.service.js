const autoBind = require("auto-bind");
const PostModel = require("./post.model");
const OptionModel = require("../option/option.model");
const { isValidObjectId } = require("mongoose");
const createHttpError = require("http-errors");
const { PostMessage } = require("./post.message");

class PostService {
  #model;
  #optionModel;
  constructor() {
    autoBind(this);
    this.#model = PostModel;
    this.#optionModel = OptionModel;
  }

  async getCategoryOption(categoryId) {
    const options = await this.#optionModel.find({ category: categoryId });

    return options;
  }

  async create(dto) {
    return await this.#model.create(dto)
  }
  
  async find(userId) {
    if(userId && isValidObjectId(userId)) {
      return await this.#model.find({ userId });
    } else {
      throw new createHttpError.BadRequest(PostMessage.RequestInvalid);
    }
  }
}

module.exports = new PostService();
