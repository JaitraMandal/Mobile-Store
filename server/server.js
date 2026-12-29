require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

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
app.use('/Api/Host', hostRouter);
app.use("/Api/Phones", phoneRouter); 
app.use("/Api/Wishlist", wishlistRouter); 
app.use("/Api/Framework", frameworkRouter); 
app.use('/Api/Cart', cartRouter);


app.listen(PORT, () =>{
  console.log(`Server started on ${PORT}!`);
}) 