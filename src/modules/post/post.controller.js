const autoBind = require("auto-bind");
const { PostMessage } = require("./post.message");
const HttpCodes = require("http-codes");
const postService = require("./post.service");
const CategoryModel = require("../category/category.model");
const createHttpError = require("http-errors");
const { Types } = require("mongoose");
const { getAddressDetails } = require("../../common/utils/http");
const { removePropertyInobject } = require("../../common/utils/functions");

class PostController {
  #service;
  success_message;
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
        category = await CategoryModel.findOne({ slug });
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
      const userId = req.user._id;
      let images = req?.files?.map((image) => image?.path?.slice(7));
      let {
        title_post: title,
        description: content,
        lat,
        lng,
        category,
        amount
      } = req.body;

      // Validate required fields
      if (!title || !content || !lat || !lng || !category) {
        throw new createHttpError.BadRequest("All fields are required");
      }

      lat = parseFloat(lat);
      lng = parseFloat(lng);

      if (
        isNaN(lat) ||
        isNaN(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
      ) {
        throw new createHttpError.BadRequest("Invalid latitude or longitude");
      }

      const { address, province, city, district } = await getAddressDetails(
        lat,
        lng
      );

      let options = removePropertyInobject(req.body, [
        "amount",
        "title_post",
        "description",
        "lat",
        "lng",
        "category",
        "images",
      ]);

      // Handle file uploads if any
      if (req.files && req.files.length > 0) {
        images = req.files.map((file) => file.filename || file.path);
      }

      await this.#service.create({
        userId,
        title,
        amount,
        content,
        coordinate: [parseFloat(lat), parseFloat(lng)],
        images: images,
        category: new Types.ObjectId(category),
        options,
        address,
        province,
        city,
        district,
      });

      this.success_message = PostMessage.Created;
      return resp.redirect("/post/my");
    } catch (error) {
      console.error("Create post error:", error); // Detailed error logging
      next(error);
    }
  }

  async findMyPosts(req, resp, next) {
    try {
      const userId = req.user._id;
      const posts = await this.#service.find(userId);
      resp.render("./pages/panel/posts.ejs", {
        posts,
        count: posts.length,
        success_message: this.success_message,
        error_message: null,
      });
      this.success_message = null;
    } catch (error) {
      next(error);
    }
  }
  async remove(req, resp, next) {
    try {
      const { id } = req.params;
      await this.#service.remove(id);
      this.success_message = PostMessage.Deleted;
      return resp.redirect("/post/my");
    } catch (error) {
      next(error);
    }
  }

  async showPost(req, resp, next) {
    try {
      const { id } = req.params;
      const post = await this.#service.checkExist(id);
      resp.locals.layout = "./layouts/website/main.ejs";
      resp.render("./pages/home/post.ejs", {
        post,
      });
    } catch (error) {
      next(error);
    }
  }
  async postList(req, resp, next) {
    try {
      const query = req.query;
      const posts = await this.#service.findAll(query);
      resp.locals.layout = "./layouts/website/main.ejs";
      resp.render("./pages/home/index.ejs", {
        posts,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PostController();
