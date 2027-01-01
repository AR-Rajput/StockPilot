const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middlewares/verifyToken");

const {
  showHolding,
} = require("../controllers/holdingController");

router.get("/holdings", verifyToken, showHolding);

module.exports = router;
