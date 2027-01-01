require("dotenv").config();
const mongoose = require("mongoose");
const watchlistData = require("./watchlistData");
const Watchlist = require("../../models/watchlist");

const url = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(url);
  console.log("Connected to DB");
}

const initWatchlist = async () => {
  await Watchlist.deleteMany({});
  await Watchlist.insertMany(watchlistData);
  console.log("watchlist data was initialized");
};

main()
  .then(async () => {
    await initWatchlist();
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
