function NotFoundHandler(app) {
    app.use((req, resp, next) => {
        resp.status(404).json({
            message: "Route Not Found"
        })
    })
}

module.exports = {
    NotFoundHandler
}