import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

import  sequelize  from "./config/database.js";
import Product from './models/product.js';
import productRoutes from './routes/productRoutes.js';
import errorHandler from "./middlewares/errorMiddleware.js";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use(helmet());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// protect from scripting
// app.use(
//   helmet.contentSecurityPolicy({
//     directives: {
//       defaultSrc: ["'self'"],
//       scriptSrc: ["'self'"]
//     }
//   })
// );

// middlewares
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}));


// STATIC FILES: This allows you to put images in a folder called 'public/images'

app.use('/images', express.static('public/images'));

// rate limting

const limiter = rateLimit({
    windowMs:5*60*1000, // 15mint
    limit:100,
    message:"Too many request"
});
app.use(limiter);

// API Versioning
app.use('/api/v1/products', productRoutes);

// middleware errorhandle
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));