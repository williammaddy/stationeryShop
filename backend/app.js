const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
dotenv.config({path:path.join(__dirname,'config','config.env')});
const products = require('./routes/product');
const order = require('./routes/order');
const connectDatabase = require('./config/connectdatabase');
connectDatabase();
app.use(express.json());
app.use(cors());
app.use('/api/v1/',products);
app.use('/api/v1/',order);
app.listen(process.env.PORT,()=>{
    console.log(`your server is : http://localhost:${process.env.PORT}`);
})