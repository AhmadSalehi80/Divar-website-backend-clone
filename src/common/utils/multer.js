const multer = require("multer-utf8")
const upload = multer({
    dest: 'uploads/',
})


module.exports = {
    upload
}
