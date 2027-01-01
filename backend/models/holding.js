const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const holdingSchema = new Schema({
  name: {
    type: String,
    required: true,
  },

  qty: {
    type: Number,
    required: true,
    min: 1,
  },

  prevClose: {
    type: Number,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  curValue: {
    type: Number,
  },

  net: {
    type: String,
  },

  percent: {
    type: String,
  },

  isDown: {
    type: Boolean,
  },

  owner: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
});

// One holding per user per stock
holdingSchema.index(
  { owner: 1, name: 1 },
  { unique: true }
);

const Holding = mongoose.model("holding", holdingSchema);
module.exports = Holding;
