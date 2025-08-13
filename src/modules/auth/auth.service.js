const autoBind = require("auto-bind")
const { userModel } = require("../user/user.model")
const createHttpError = require("http-errors")
const { AuthMessage } = require("./auth.messages")
const { randomInt } = require("crypto")

class AuthService {
    #model
    constructor() {
        autoBind(this)
        this.#model = userModel
    }
    async sendOTP(mobile) {
        const user = await this.#model.findOne({mobile})
        const now = new Date().getTime()
        const otp = {
            code: randomInt(10000, 99999), // generates a random int number between 10-000 and 99-999 
            expiresIn: now + (1000 * 60 * 2) // 2 minutes
        }
        if(!user) {
            const newUser = await this.#model.create({
                mobile, 
                otp,
            })
            return newUser
        }

        if(user.otp && user.otp.expiresIn > now) {
            throw new createHttpError.BadRequest(AuthMessage.OtpCodeNotExpired)
        }
        
        user.otp = otp
        await user.save()

        return user
    }
    async checkOTP(mobile, code) {
        
    }
    async checkExistByMobile(mobile) {
        const user = await this.#model.findOne({mobile})
        if(!user) throw new createHttpError.NotFound(AuthMessage.NotFound)
        return user
        
    }

}

module.exports = new AuthService()