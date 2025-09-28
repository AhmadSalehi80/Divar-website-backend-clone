/**
 * @swagger
 * tags:
 *   - name: Option
 *     description: Option Module and Routes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateOption:
 *       type: object
 *       required:
 *         - title
 *         - key
 *         - type
 *         - category
 *       properties:
 *         title:
 *           type: string
 *         key:
 *           type: string
 *         category:
 *           type: string
 *         guide:
 *           type: string
 *         required:
 *           type: boolean
 *         type:
 *           type: string
 *           enum:
 *             - number
 *             - string
 *             - boolean
 *             - array
 *         enum:
 *           type: array
 *           items:
 *             type: string
 *     UpdateOption:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         key:
 *           type: string
 *         category:
 *           type: string
 *         guide:
 *           type: string
 *         required:
 *           type: boolean
 *         type:
 *           type: string
 *           enum:
 *             - number
 *             - string
 *             - boolean
 *             - array
 *         enum:
 *           type: array
 *           items:
 *             type: string
 */

/**
 * @swagger
 * /option:
 *   post:
 *     summary: create new option for category
 *     tags:
 *       - Option
 *     requestBody:
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *     responses:
 *       201:
 *         description: Option created successfully
 */

/**
 * @swagger
 * /option/by-category/{categoryId}:
 *   get:
 *     summary: get all Options of category
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of all Options
 */

/**
 * @swagger
 * /option/by-category-slug/{slug}:
 *   get:
 *     summary: get all Options of category
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of all Options
 */

/**
 * @swagger
 * /option/{id}:
 *   get:
 *     summary: get option by id 
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Option details
 */

/**
 * @swagger
 * /option/{id}:
 *   delete:
 *     summary: delete option by id 
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Option Deleted Successfully
 */

/**
 * @swagger
 * /option/{id}:
 *   put:
 *     summary: update option by id 
 *     tags:
 *       - Option
 *     requestBody:
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/UpdateOption'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateOption'
 *     responses:
 *       200:
 *         description: Option Updated Successfully
 */

/**
 * @swagger
 * /option:
 *   get:
 *     summary: get all options 
 *     tags:
 *       - Option
 *     responses:
 *       200:
 *         description: List of all Options
 */