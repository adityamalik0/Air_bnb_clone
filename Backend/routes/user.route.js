const express = require('express');
const isAuth = require('../Middleware/isAuth');
const getCurrentUser = require('../controller/user.Controller');

const userRouter = express.Router();


userRouter.get('/currentuser',isAuth,getCurrentUser);





module.exports = userRouter;