require("dotenv").config();
const mongoose = require("mongoose");
const initHoldingData = require("./holdingsData");
const Holding = require("../../models/holding");

const url = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(url);
  console.log("Connected to DB");
}

let initHolding = async () => {
    await Holding.deleteMany({});
    let newInitHoldingData = initHoldingData.map((obj) => ({...obj,owner:"6b3496f8824557f725dbda63"}))
    await Holding.insertMany(newInitHoldingData)
    console.log("Holding data initialized");
}

main()
  .then( async() => {
    await initHolding();
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
