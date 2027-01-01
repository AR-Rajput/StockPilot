const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const watchlistSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  prevClose: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  percent: {
    type: String,
  },
  isDown: {
    type: Boolean,
  },
});

const Watchlist = mongoose.model("watchlist", watchlistSchema);
module.exports = Watchlist;