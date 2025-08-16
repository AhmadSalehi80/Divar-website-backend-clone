const userService = require("./user.service")
const autoBind = require("auto-bind")
// const cookie = require("cookie-parser")
const {NodeEnv} = require("../../common/constants/env.enum")

class UserController {
    #service
    constructor() {
        autoBind(this)
        this.#service = userService
    }

    async whoami(req, resp, next) {
        try {
            const user = req.user
            return resp.json({
                status: 'success',
                message: 'User retrieved successfully',
                data: user
            });
        } catch (error) {
            next(error)
        }
    }
    

}

module.exports = new UserController()