const autoBind = require("auto-bind");
const PostModel = require("./post.model");
const OptionModel = require("../option/option.model");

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
}

module.exports = new PostService();
