const express = require('express');
const authRoute = express.Router();

const {signUp,login,logout} = require('../controller/auth.controller')

authRoute.post("/signUp",signUp)
authRoute.post("/login",login)
authRoute.post("/logout",logout)

module.exports = authRoute;