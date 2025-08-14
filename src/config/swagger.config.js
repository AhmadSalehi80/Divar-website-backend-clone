const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

function swaggerConfig(app) {
  const swaggerDocument = swaggerJsDoc({
    definition: {
      openapi: "3.0.1",
      info: {
        title: "divar-backend",
        description: "Ahmad Salehi Divar Clone Backend",
        version: "1.0.0"
      }
    },
    apis: [process.cwd() + "/src/modules/**/*.swagger.js"]
  });

  const swagger = swaggerUi.setup(swaggerDocument, {});
  app.use("/swagger", swaggerUi.serve, swagger);
}

module.exports = swaggerConfig;