const Holding = require("../models/holding");

module.exports.showHolding = async (req, res) => {
  try {
    const holdings = await Holding.find({
      owner: req.user.id,
    });

    return res.status(200).json(holdings);

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch holdings",
    });
  }
};