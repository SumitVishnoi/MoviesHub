const favoriteModel = require("../models/favorite.model")


async function createFavorite(req, res) {
    const userId = req.user.id
    const postId = req.params.postId

    const isFavorited = await favoriteModel.findOne({
        user: userId,
        post: postId
    })

    if(isFavorited) {
        return res.status(400).json({
            message: "Already added into favorite"
        })
    }

    const favorite = await favoriteModel.create({
        user: userId,
        post: postId
    })

    res.status(201).json({
        message: "Added into favorite",
        favorite
    })
}

module.exports = {createFavorite}