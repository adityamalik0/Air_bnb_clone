const express = require('express');
const isAuth = require('../Middleware/isAuth');
const upload = require('../Middleware/multer');
const { addListing ,getListing ,findlisting,updatelisting, deletingListing, ratingListing , search} = require('../controller/listing.controller');
const listingRouter = express.Router();

listingRouter.post('/add', isAuth , upload.fields([
    {name:"image1", maxCount:1},
    {name:"image2" , maxCount:1},
    {name:"image3" , maxCount:1}
]),
addListing
)

listingRouter.post('/update/:id', isAuth , upload.fields([
    {name:"image1", maxCount:1},
    {name:"image2" , maxCount:1},
    {name:"image3" , maxCount:1}
]),
updatelisting
)

listingRouter.get('/get',getListing);
listingRouter.get('/findlistingbyid/:id',isAuth,findlisting)
listingRouter.delete('/deletelisting/:id',isAuth,deletingListing)
listingRouter.post('/ratings/:id',isAuth,ratingListing)
listingRouter.get('/search',search)


module.exports = listingRouter;