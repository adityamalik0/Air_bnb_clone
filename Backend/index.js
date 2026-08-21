require("dotenv").config();
const express = require("express");
const connectDb = require("./config/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Production-ready middlewares (Inhe terminal me install kar lein: npm i helmet compression)
const compression = require("compression"); 
const helmet = require("helmet"); 

const authRoute = require("./routes/auth.route");
const userRouter = require("./routes/user.route");
const listingRouter = require("./routes/listing.route");
const bookingRouter = require("./routes/booking.route");

const app = express();

// 1. Database Connection
connectDb();

// 2. Security & Performance Middlewares
app.use(helmet()); // HTTP headers ko secure karta hai
app.use(compression()); // JSON response ko compress (Gzip) karke API ko 10x fast karta hai

// 3. Dynamic CORS (Ready for Deployment)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://adityamalik0.github.io"
    ],
    credentials: true,
  })
);

// 4. Body Parsers with Size Limits (Protects from DDoS)
app.use(express.json({ limit: "10mb" })); 
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// 5. Routes
app.use("/api/auth", authRoute);
app.use("/api/user", userRouter);
app.use("/api/listing", listingRouter);
app.use("/api/booking", bookingRouter);

// 6. 404 Route Handler (Agar frontend kisi galat API ko call kare)
app.use((req, res, next) => {
  res.status(404).json({ message: "API Route Not Found" });
});

// 7. Global Error Handler (Prevents Server Crash)
app.use((err, req, res, next) => {
  console.error("Global Server Error:", err.stack);
  res.status(500).json({ 
    message: "Internal Server Error",
    // Dev mode mein error details dikhayega, production me hide kar dega
    error: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port} in ${process.env.NODE_ENV || 'development'} mode`);
});