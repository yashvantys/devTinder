const mongoose = require('mongoose');


const connectDB = async () => {
    await mongoose.connect('mongodb+srv://yash_yadav:Sunita123@cluster0.fuq3i.gcp.mongodb.net/devTinder');
}
module.exports = connectDB;