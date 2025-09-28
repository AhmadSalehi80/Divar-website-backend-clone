const autoBind = require("auto-bind");
const optionService = require("./option.service");
const { OptionMessage } = require("./option.message");
const HttpCodes = require("http-codes");

class OptionController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = optionService;
  }

  async create(req, resp, next) {
    try {
      const { title, key, guide, enum: list, type, category, required } = req.body;
      await this.#service.create({
        title,
        key,
        guide,
        enum: list,
        type,
        category,
        required
      });
      return resp.status(HttpCodes.CREATED).json({
        message: OptionMessage.Created,
      });
    } catch (error) {
      next(error);
    }
  }
  async update(req, resp, next) {
    try {
      const { title, key, guide, enum: list, type, category, required } = req.body;
      const { id } = req.params;
      await this.#service.update(id, {
        title,
        key,
        guide,
        enum: list,
        type,
        category,
        required
      });
      return resp.json({
        message: OptionMessage.Updated,
      });
    } catch (error) {
      next(error);
    }
  }
  async find(req, resp, next) {
    try {
      const options = await this.#service.find();
      return resp.json(options);
    } catch (error) {
      next(error);
    }
  }

  async findByCategoryId(req, resp, next) {
    try {
      const { categoryId } = req.params;
      const option = await this.#service.findByCategoryId(categoryId);
      return resp.json(option);
    } catch (error) {
      next(error);
    }
  }

  async findById(req, resp, next) {
    try {
      const { id } = req.params;
      const option = await this.#service.findById(id);
      return resp.json(option);
    } catch (error) {
      next(error);
    }
  }

  async removeById(req, resp, next) {
    try {
      const { id } = req.params;
      await this.#service.removeById(id);
      return resp.json({
        message: OptionMessage.Deleted,
      });
    } catch (error) {
      next(error);
    }
  }

  async findByCategorySlug(req, resp, next) {
    try {
      const { slug } = req.params;
      const options = await this.#service.findByCategorySlug(slug);
      return resp.json(options);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OptionController();
