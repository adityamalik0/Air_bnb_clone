const express = require('express');
const isAuth = require('../Middleware/isAuth');
const { createBooking, cancelBooking } = require('../controller/booking.controler');
let bookingRouter = express.Router();

bookingRouter.post('/create/:id',isAuth,createBooking)
bookingRouter.delete('/cancel/:id',isAuth,cancelBooking)




module.exports = bookingRouter;