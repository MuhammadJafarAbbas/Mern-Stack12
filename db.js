const mongoose = require("mongoose")

//before MongoDB connection URL
const mongoURL = 'mongodb://localhost:27017/hotels';

//setup the mongoDb connnection 
mongoose.connect(mongoURL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})

//Get the default connection
//Mongoose mantains a default connection object representing the default connnection
const db = mongoose.connection;

db.on('connected', () => {
    console.log("connected to MongoDB server")
})

db.on('error', (err) => {
    console.error('MongoDB connection error',err)
})

db.on('disconnected', () => {
    console.log('MongoDB disconnected')

})