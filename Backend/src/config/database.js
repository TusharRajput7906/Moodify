const mongoose = require("mongoose");

async function connectToDb(){
    try{
       await mongoose.connect(process.env.MONGO_URI);
        console.log("Connect to database");
    }catch(err){
        console.log("Error connecting to the database",err.message);
    }
}

module.exports = connectToDb;