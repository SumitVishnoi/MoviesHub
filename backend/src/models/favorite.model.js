const mongoose = require("mongoose")

const favoriteSchema = new mongoose.Schema({
    user: {
        type: String,
        required: [true, "user id is required for adding element into favorite"]
    },
    post: {
        type: String,
        required: [true, "post id is required for adding element into favorite"]
    }
}, {
    timestamps: true
})

const favoriteModel = mongoose.model("favorites", favoriteSchema)

module.exports = favoriteModel