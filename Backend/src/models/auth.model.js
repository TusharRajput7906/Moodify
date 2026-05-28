const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"Always unique"],
        required:true
    },
    email:{
        type:String,
        unique:[true,"Always unique"],
        required:true
    },
    password:{
        type:String,
        required:true,
        select:false
    }
});

const userModel = mongoose.model("user",userSchema);

module.exports = userModel;
