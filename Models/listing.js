const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title : {
        type: String,
        required: true,
    },
    image : {
        type: String
    },
    promotionalTags : {
        type: String
    },
    Location : {
        type: String
    },
    Specifications : {
        type: String
    },
    mobileNo: {
        type: Number,
        required: true
    },
    Category: {
        type: String,
        required: true
    },
    subCategory: {
        type: String,
        required: true
    }
});

const Listing = mongoose.model("Listing" , listingSchema);

module.exports = Listing;