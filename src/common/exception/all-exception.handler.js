function AllExceptionsHandler(app) {
    app.use((err, req, resp, next) => {
        let status = err?.status ?? err?.statusCode ?? err?.code
        if(!status || isNaN(+status) || status > 511 || status < 200) {
            status = 500
        }
        resp.status(status).json({
            message: err?.message ?? err?.stack ?? "Internal Server Error"
        })
    })
}

module.exports = {
    AllExceptionsHandler
}