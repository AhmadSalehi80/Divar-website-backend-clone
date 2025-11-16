const autoBind = require("auto-bind");
const { PostMessage } = require("./post.message");
const HttpCodes = require("http-codes");
const postService = require("./post.service");
const CategoryModel = require("../category/category.model");
const createHttpError = require("http-errors");

class PostController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = postService;
  }

  async createPostPage(req, resp, next) {
    try {
      let { slug } = req.query;
      let showBack = false;
      let options, category;
      let match = {
        parent: null,
      };
      if (slug) {
        slug = slug.trim();
        const category = await CategoryModel.findOne({ slug });
        if (!category) throw new createHttpError.NotFound(PostMessage.NotFound);
        options = await this.#service.getCategoryOption(category._id);
        if (options.length == 0) {
          options = null;
        }
        showBack = true;
        match = { parent: category._id };
      } else {
      }
      const categories = await CategoryModel.aggregate([
        {
          $match: match,
        },
      ]);
      resp.render("./pages/panel/create-post.ejs", {
        categories,
        showBack,
        category: category?._id.toString(),
        options,
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req, resp, next) {
    try {
      console.log(req.body);
      let { name, icon, slug, parent } = req.body;
      // if (parent === "") parent = undefined;
      await this.#service.create({ name, icon, slug, parent });
      return resp.status(HttpCodes.CREATED).json({
        message: PostMessage.Created,
      });
    } catch (error) {
      next(error);
    }
  }

  async find(req, resp, next) {
    try {
    } catch (error) {
      next(error);
    }
  }
  async remove(req, resp, next) {
    try {
      // const { id } = req.params;
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PostController();

