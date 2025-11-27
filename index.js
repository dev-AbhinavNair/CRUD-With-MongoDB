//add express framework to use it in server
const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

//add mongoose framework
const mongoose = require('mongoose');

const user = require('./models/product.model.js');

app.use(express.json());


app.get('/api/users-all', async (req,res) => {
    try {
        const product = await user.find({});
        res.status(200).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal server error")
    }
});

app.get('/api/users-one', async (req,res) => {

    const {id} = req.body;

    try {
        const product = await user.findOne({_id: id});

        if (!product) return res.status(404).send("User not found");

        res.status(200).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal server error")
    }
})

app.post('/api/users', async (req,res) => {
    try {
        const product = await user.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).send(`Internal server error: ${error}`)
    }
});



app.delete('/api/users', async (req,res) => {

    const {id} = req.body;

    try {
        const product = await user.deleteOne({_id:id});
        res.status(200).send("User deleted Successfully!");
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal server error")
    }
});


//connect to mongodb
mongoose.connect(process.env.mongoURL)
  .then(() => {
    console.log('MongoDB connected successfully');

    //start server on port after mongodb starts
    app.listen(process.env.PORT, () => console.log(`Server running on port: ${process.env.PORT}`));
})
  .catch(err => console.error('MongoDB connection error:', err));



//node js get to get useer request and send responses
app.get('/test', (req,res) => {
    res.send("Hello from node api");
})