const mongoose = require("mongoose");
require("dotenv").config();


exports.dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=> {
        console.log("Database connection successfull");
    })
    .catch((error) => {
        console.log("Database connection issue");
        console.log(error);
        process.exit(1);
    })
}