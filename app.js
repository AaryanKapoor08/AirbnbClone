const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const MONGO_URL= "mongodb://127.0.0.1:27017/wanda";

main().then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


app.get("/", (req, res) => {
    res.send("Hi, I am root");
});
//Index Route
app.get("/listings", async (req,res)=> {
    const allListings = await Listing.find({});
    res.render("listings/index",{ allListings });
    });

    
//New Route 
app.get("/listings/new", (req,res)=> {
    res.render("listings/new.ejs")
}); 


//show Route
app.get("/listings/:id", async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});

})

//Create Route
app.post("/listings",async(req,res)=>{
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});

//Edit Route
app.get("/listings/:id/edit",async (req,res)=> {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})

});

//Update Route
 app.put("/listings/:id", async (req,res)=> {
     let { id } = req.params;
     await Listing.findByIdAndUpdate(id, {...req.body.listing});
     res.redirect(`/listings/${id}`);
 });

//Delete route 
app.delete("/listings/:id", async (req,res)=> {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);

    res.redirect("/listings");
});


// PHASE 2 







// app.put("/listing/:id", async (req, res) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id);

//     // Manually assign fields
//     listing.title = req.body.listing.title;
//     listing.description = req.body.listing.description;
//     listing.country = req.body.listing.country;
//     listing.location = req.body.listing.location;

//     // For price, convert to Number
//     listing.price = Number(req.body.listing.price);

//     // For image, let the setter handle default if blank
//     listing.image = req.body.listing.image;

//     await listing.save();
//     res.redirect("/listings");
// });




// app.get("/testListing", async (req,res) => {
//     let sampleListing = new Listing({
//         title: "Sample Listing",
//         description: "This is a sample listing for testing purposes.",
//         price: 100,
//         location: "Sample Location",
//         country: "Sample Country"
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("okay");
// });

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});
