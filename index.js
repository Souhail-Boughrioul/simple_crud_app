const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product.route.js');

require('dotenv').config();

const app = express();

app.use(express.json());

const db = process.env.MONGO_URI;

// routes
app.use('/api/products', productRoutes);


app.get('/', (req, res)=>{
    res.send("welcome to the server");
});



mongoose.connect(`${db}`)
.then(()=>{
    console.log("you are connected to your database");
    app.listen(3000, ()=>{
    console.log("the server runing in port 3000")
})
}).catch((err)=>{
    console.log("you are failed to connected to database",err)
})