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

  // async create(req, resp, next) {
  //   try {
  //     let {
  //       title_post: title,
  //       description: content,
  //       lat,
  //       lng,
  //       category,
  //     } = req.body;
  //     const result = await axios
  //       .get(`${process.env.MAP_IR_URL}?lat=${lat}&lon=${lng}`, {
  //         headers: {
  //           "x-api-key": process.env.MAP_API_KEY,
  //         },
  //       })
  //       .then((resp) => resp.data);
  //       console.log(result);
  //     delete req.body["title_post"];
  //     delete req.body["description"];
  //     delete req.body["lat"];
  //     delete req.body["lng"];
  //     delete req.body["category"];
  //     delete req.body["images"];
  //     let options = req.body;
  //     // if (parent === "") parent = undefined;
  //     await this.#service.create({
  //       title,
  //       content,
  //       coordinate: [lat, lng],
  //       images: [],
  //       category: new Types.ObjectId(category),
  //       options,
  //       address: result.address,
  //       province: result.province,
  //       city: result.city,
  //       district: result.region,

  //     });
  //     return resp.status(HttpCodes.CREATED).json({
  //       message: PostMessage.Created,
  //     });
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async create(req, resp, next) {
    try {
      console.log(req.files);
      let images = req?.files?.map(image => image?.path?.slice(7));
      let {
        title_post: title,
        description: content,
        lat,
        lng,
        category,
      } = req.body;

      // Validate required fields
      // if (!title || !content || !lat || !lng || !category) {
      //   throw new createHttpError.BadRequest("All fields are required");
      // }

      // lat = parseFloat(lat);
      // lng = parseFloat(lng);
      
      // if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      //   throw new createHttpError.BadRequest("Invalid latitude or longitude");
      // }

      const { address, province, city, district } = await getAddressDetails(lat, lng);

      let options = removePropertyInobject(req.body, [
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
        title,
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

      return resp.status(HttpCodes.CREATED).json({
        message: PostMessage.Created,
      });
    } catch (error) {
      console.error("Create post error:", error); // Detailed error logging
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
