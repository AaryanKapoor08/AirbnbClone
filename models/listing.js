const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: { 
  type: String,
  default: "https://wallpapers.com/images/hd/gray-background-of-black-goku-phone-9u3qfbiof25oj93n.jpg",
  set: (v) => (!v || v.trim() === "") 
    ? "https://wallpapers.com/images/hd/gray-background-of-black-goku-phone-9u3qfbiof25oj93n.jpg"
    : v,
},

    // image: { 
    //     type: String,
    //     default: "https://wallpapers.com/images/hd/gray-background-of-black-goku-phone-9u3qfbiof25oj93n.jpg" ,
    //     set: (v) => v === "" ? "https://wallpapers.com/images/hd/gray-background-of-black-goku-phone-9u3qfbiof25oj93n.jpg" : v,

    // },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
