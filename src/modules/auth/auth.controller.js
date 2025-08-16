const { AuthMessage } = require("./auth.messages")
const authService = require("./auth.service")
const autoBind = require("auto-bind")
// const cookie = require("cookie-parser")
const {NodeEnv} = require("../../common/constants/env.enum")
const { CookieNames } = require("../../common/constants/cookies.enum")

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

            const token = await this.#service.checkOTP(mobile, code);

            return resp.cookie(CookieNames.AccessToken, token, {
                httpOnly: true,
                secure: process.env.NODE_ENV == NodeEnv.Production

            }).status(200).json({
                message: AuthMessage.LoginSuccessfully
            });
        } catch (error) {
            console.error('Error in sendOTP:', error);
            next(error);
        }
    }
    async logout(req, resp, next) {
        try {
            return resp.clearCookie(CookieNames.AccessToken).status(200).json({
                message: AuthMessage.LogoutSuccessfully
            })

        } catch (error) {
            next(error)
        }
    }

}

module.exports = new AuthController()