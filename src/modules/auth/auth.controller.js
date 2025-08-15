const { AuthMessage } = require("./auth.messages")
const authService = require("./auth.service")
const autoBind = require("auto-bind")

class AuthController {
    #service
    constructor() {
        autoBind(this)
        this.#service = authService
    }

    async sendOTP(req, resp, next) {
        try {
            const { mobile } = req.body;

            await this.#service.sendOTP(mobile);

            return resp.json({
                message: AuthMessage.SendOtpSuccessfully
            });
        } catch (error) {
            console.error('Error in sendOTP:', error);
            next(error);
        }
    }
    async checkOTP(req, resp, next) {
        try {
            const { mobile, code } = req.body;

            await this.#service.checkOTP(mobile, code);

            return resp.json({
                message: AuthMessage.LoginSuccessfully
            });
        } catch (error) {
            console.error('Error in sendOTP:', error);
            next(error);
        }
    }
    async logout(req, resp, next) {
        try {
            
        } catch (error) {
            next(error)
        }
    }

}

module.exports = new AuthController()