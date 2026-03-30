const User = require("../models/user");

exports.createUser = async(req, res) => {
    try {
        const {fullName, email, zip, location} = req.body;
        if(!fullName || !email || !zip || !location){
            return res.status(400).json({
                success: false,
                message: "All fileds are mendatory"
            })
        }

        const user = await User.create({fullName, email, zip, location});

        res.status(200).json({
            success: true,
            message: "User created successfully",
            response: user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error,
            message: "Something went wrong"
        })
    }
}


exports.getAllUser = async(req, res) => {
    try {
        const allUser = await User.find({});

        res.status(200).json({
            success: true,
            response: allUser
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            errors: error,
            message: "Something went wrong"
        })
    }
}
