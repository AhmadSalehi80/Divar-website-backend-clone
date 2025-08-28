const autoBind = require("auto-bind");
const optionService = require("./option.service");
const { OptionMessage } = require("./option.message");
const HttpCodes = require("http-codes")


class OptionController {
    #service
    constructor() {
        autoBind(this)
        this.#service = optionService 
    }

    async create(req, resp, next) {
        try {
            
        } catch (error) {
            next(error)
        }
    }

    async find(req, resp, next) {
        try {
          
        } catch (error) {
            next(error)
        }
    }

    async findByCategoryId(req, resp, next) {
        try {
          
        } catch (error) {
            next(error)
        }
    }

    async findById(req, resp, next) {
        try {
          
        } catch (error) {
            next(error)
        }
    }

}

module.exports = new OptionController()