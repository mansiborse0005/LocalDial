const express = require("express");
const app = express();
const Listing = require("./Models/listing.js");
const path = require("path");

const mongoose = require("mongoose");

const MONGO_URL = "mongodb://127.0.0.1:27017/GoLocal";

main().then( () => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended: true}));


// app.get("/testListing" , async(req , res) => {
//     let sampleListing = new Listing({
//         title: "My beauty parlour",
//         promotionalTags: "Trending",
//         Location: "Daranagar, Sitapur",
//         Specifications: "Bridal makeup",
//         mobileNo: "1234567891"
//     });

//     await sampleListing.save();
//     console.log("Sample was saved");
//     res.send("Successfull testing.");
// });

// CATEGORY ROUTE
app.get("/category" , async(req , res) => {
    const allCategory = await Listing.find({});
    res.render("listings/category.ejs" , {allCategory});
})

// INDEX ROUTE
app.get("/listings" , async(req , res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});
});

// NEW ROUTE
app.get("/listings/new" , async (req , res) => {
    res.render("listings/new.ejs");
});

// CREATE ROUTE
app.post("/listings" , async(req , res) => {
    let listing = req.body.listing;
    const newListing =  new Listing(listing);
    await newListing.save();
    res.redirect("/listings")
});

// SHOW ROUTE
app.get("/listings/:id" , async (req , res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs" , {listing});
});



app.get("/" , (req , res) => {
    res.send("Hey, I am root");
});

app.listen(8080 , () => {
    console.log("App is listening on port 8080");
});