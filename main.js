const express = require("express");
const dotenv = require("dotenv");
const swaggerConfig = require("./src/config/swagger.config");
const { mainRouter } = require("./src/app.routes");
const { NotFoundHandler } = require("./src/common/exception/notFound.handler");
const {
  AllExceptionsHandler,
} = require("./src/common/exception/all-exception.handler");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const expressEjsLayouts = require("express-ejs-layouts");
const moment = require("jalali-moment");
const methodOverride = require("method-override");

dotenv.config();

async function main() {
  const app = express();
  const port = process.env.PORT;
  require("./src/config/mongoose.config");

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser(process.env.COOKIE_SECRET_KEY));

  // Optional fallback for req.body if needed
  app.use((req, res, next) => {
    if (!req.body) req.body = {};
    next();
  });

  app.use(express.static("public"));
  app.use(expressEjsLayouts);
  app.use(methodOverride("_method"));
  app.set("view engine", "ejs");
  app.set("layout extractScripts", true);
  app.set("layout extractStyles", true);
  app.set("views", "./views");
  app.set("layout", "./layouts/panel/main.ejs");

  // Swagger after routing
  swaggerConfig(app);

  // main router with all routes
  app.use(mainRouter);
  app.locals.moment = moment;

  // Error handling middlewares
  NotFoundHandler(app);
  AllExceptionsHandler(app);

  app.listen(port, () => {
    console.log(`Server Running On Port ${port} - http://localhost:${port}`);
  });
}

main();
