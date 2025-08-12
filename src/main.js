const express = require("express")
const PORT = process.env.PORT || 3000
const dotenv = require("dotenv")

dotenv.config()

async function main() {
    const app = express()

    app.listen(PORT, () => {
        console.log(`Server Running On Port ${PORT} - http://localhost:${PORT}`)
    })
}

main()