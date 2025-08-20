const { Schema, model, Types} = require("mongoose")

const CategoryShcema = new Schema({
    name: {type: String, required: true},
    slug: {type: String, required: true, index: true},
    icon: {type: String, required: true},
    parent: {type: Types.ObjectId, ref: "Category", required: false},   
    parents: {type: [Types.ObjectId], ref: "Category", required: false, default: []}
}, {
    versionKey: false,
    id: false,
    toJSON: {
        virtuals: true,
    }
})

CategoryShcema.virtual("children", {
    ref: "Category",
    localField: "_id",
    foreignField: "parent"
})

const CategoryModel = model("category", CategoryShcema)

module.exports = {
    CategoryModel
}