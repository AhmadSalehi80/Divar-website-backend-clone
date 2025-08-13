const express = require("express")
const dotenv = require("dotenv")
const swaggerConfig = require("./src/config/swagger.config")

dotenv.config()

async function main() {
    const app = express()
    const PORT = process.env.PORT || 3000
    require("./src/config/mongoose.config")
    swaggerConfig(app)
    app.listen(PORT, () => {
        console.log(`Server Running On Port ${PORT} - http://localhost:${PORT}`)
    })
}

main()  