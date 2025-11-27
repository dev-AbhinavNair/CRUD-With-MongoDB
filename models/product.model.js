const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        name: {
            type:String,
            required: [true, "Please enter name."]
        },

        _id: {
            type: Number,
            required: [true, "Enter id"]
        },

        jobTitle: {
            type: String,
            required: [false, "Enter Job Title"]
        }
    }
);

const user = mongoose.model("User", userSchema);

module.exports = user;