require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const {requireAuth} = require("./middlewares/authMiddleware")

const authRouter = require('./routes/authRouter');
const hostRouter = require('./routes/hostRouter');
const phoneRouter = require('./routes/phoneRouter');
const frameworkRouter = require('./routes/frameworkRouter');
const wishlistRouter = require('./routes/wishlistRouter');
const cartRouter = require('./routes/cartRouter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("Connected to MongoDB");
}).catch((error) => {
  console.error("MongoDB connection error:", error);
});

app.use("/Api/Auth", authRouter); 
app.use('/Api/Host', requireAuth, hostRouter);
app.use("/Api/Phones", requireAuth, phoneRouter); 
app.use("/Api/Wishlist", requireAuth, wishlistRouter); 
app.use("/Api/Framework", requireAuth, frameworkRouter); 
app.use('/Api/Cart', requireAuth, cartRouter);


app.listen(PORT, () =>{
  console.log(`Server started on ${PORT}!`);
}) 