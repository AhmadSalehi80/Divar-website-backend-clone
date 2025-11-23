const autoBind = require("auto-bind")
const UserModel  = require("../user/user.model")
const createHttpError = require("http-errors")
const { AuthMessage } = require("./auth.messages")
const { randomInt } = require("crypto")
const jwt = require("jsonwebtoken")


class AuthService {
    #model
    constructor() {
        autoBind(this)
        this.#model = UserModel
    }
    async sendOTP (mobile) {
        let user = await this.#model.findOne({mobile});
        
        let now = new Date().getTime();
        const YEAR = 365 * 24 * 60 * 60 * 1000;
        const otp = {
            code: randomInt(10000, 100000),
            expiresIn: new Date().getTime() + YEAR
        };
        if (!user) {
            user = await this.#model.create({mobile, otp})
            return user;
        }
        if (user.otp && user.otp.expiresIn > now) {
            throw new createHttpError.BadRequest(AuthMessage.OtpCodeNotExpired);
        }
        user.otp = otp;
        await user.save();
        return user;
    }
    async checkOTP (mobile, code) {
        const user = await this.checkExistByMobile(mobile);
        const now = new Date().getTime();
        if (user?.otp?.expiresIn < now) throw new createHttpError.Unauthorized(AuthMessage.OtpCodeExpired);
        if (user?.otp?.code !== code) throw new createHttpError.Unauthorized(AuthMessage.OtpCodeIsIncorrect);
        if (!user.verifiedMobile) {
            user.verifiedMobile = true;
        }
        const accessToken = this.signToken({mobile, id: user._id});
        // user.accessToken = accessToken;      <<<     this is a bug        
        await user.save();
        return accessToken;
    }
    async checkExistByMobile(mobile) {
        const user = await this.#model.findOne({mobile})
        if(!user) throw new createHttpError.NotFound(AuthMessage.NotFound)
        return user
        
    }

   async signToken(payload) {
        const expiresIn = process.env.JWT_EXPIRES_IN || "15m"
        return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn })
    }

}

module.exports = new AuthService()