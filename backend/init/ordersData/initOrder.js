require("dotenv").config();
const mongoose = require("mongoose");
const initOrderdata = require("./ordersData");
const Order = require("../../models/order");

const url = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(url);
  console.log("Connected to DB");
}

let initOrder = async () => {
    await Order.deleteMany({});
    let newInitOrderData = initOrderdata.map((obj) => ({...obj,owner:"6b3496f8824557f725dbda63"}))
    await Order.insertMany(newInitOrderData)
    console.log("Order data initialized");
}

main()
  .then( async() => {
    await initOrder();
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
