const {Router} = require("express")
const identifyUser = require("../middlewares/auth.middleware")
const favController = require("../controllers/favorite.controller")

const favoriteRouter = Router()

favoriteRouter.post("/fav/:postId", identifyUser, favController.createFavorite)


module.exports = favoriteRouter


// a0d093c9a6b16bc86c9c3b32c10d31dc


// https://api.themoviedb.org/3/search/movie?api_key=a0d093c9a6b16bc86c9c3b32c10d31dc&query=The%20Kerala%20story