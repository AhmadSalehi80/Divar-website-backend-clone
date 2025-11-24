const { Router } = require("express");
const { AuthRouter } = require("./modules/auth/auth.routes");
const { UserRouter } = require("./modules/user/user.routes");
const { CategoryRouter } = require("./modules/category/category.routes");
const { OptionRoutes } = require("./modules/option/option.routes");
const { PostRouter } = require("./modules/post/post.routes");
const Authorization = require("./common/guard/authorization.guard");
const PostController = require("./modules/post/post.controller");
const postController = require("./modules/post/post.controller");

const mainRouter = Router();

mainRouter.use("/auth", AuthRouter);
mainRouter.use("/user", UserRouter);
mainRouter.use("/category", CategoryRouter);
mainRouter.use("/post", PostRouter);
mainRouter.use("/option", OptionRoutes);
// mainRouter.get("/:id", (req, resp) => {
//     resp.locals.layout = "./layouts/website/main.ejs";
//     resp.render("./pages/home/index.ejs");
// });
mainRouter.get("/panel", (req, resp) => {
    resp.render("./pages/panel/dashboard.ejs");
});
mainRouter.get("/auth/login", (req, resp) => {
    resp.locals.layout = "./layouts/auth/main.ejs";
    resp.render("./pages/auth/login.ejs");
});
mainRouter.get("/", postController.postList)
module.exports = {
  mainRouter,
};
