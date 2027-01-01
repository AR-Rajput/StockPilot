const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  mode: {
    type: String,
    enum: ["BUY", "SELL"],
    required: true,
  },

  qty: {
    type: Number,
    required: true,
    min: 1,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Order = mongoose.model("order", orderSchema);
module.exports = Order;
