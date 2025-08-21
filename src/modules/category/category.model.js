const { Schema, model, Types} = require("mongoose")

const CategoryShcema = new Schema({
    name: {type: String, required: true},
    slug: {type: String, required: true, index: true},
    icon: {type: String, required: true},
    parent: {type: Types.ObjectId, ref: "Category", required: false},   
    parents: {type: [Types.ObjectId], required: false, default: []}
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

function autoPopulate(next) {
    this.populate([{path: "children"}])
    next()
}

CategoryShcema.pre("find", autoPopulate).pre("findOne", autoPopulate)

const CategoryModel = model("Category", CategoryShcema)

module.exports = CategoryModel
