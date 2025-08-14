const express = require("express")
const dotenv = require("dotenv")
const swaggerConfig = require("./src/config/swagger.config")
const {mainRouter} = require("./src/app.routes")

dotenv.config()

async function main() {
    const app = express()
    const port = process.env.PORT
    require("./src/config/mongoose.config")
    app.use(express.json());
    app.use(express.urlencoded({extended: true}));
    swaggerConfig(app)
    app.use(mainRouter)
    // app.get("/", (req, resp) => {
    //     resp.send("oi")
    // })
    app.listen(port, () => {
        console.log(`Server Running On Port ${port} - http://localhost:${port}`)
    })
}

main()  