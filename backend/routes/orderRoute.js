const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middlewares/verifyToken");

const {
  showOrders,
  NewOrder,
  sellStock,
  buyMore
} = require("../controllers/orderController");

router.get("/orders", verifyToken, showOrders);
router.post("/newOrder", verifyToken, NewOrder);
router.post("/sellStock", verifyToken, sellStock);
router.put("/buyMore", verifyToken, buyMore);

module.exports = router;
