const Watchlist = require("../models/watchlist");

module.exports.showWatchlist = async (req, res) => {
  const watchlists = await Watchlist.find({});
  res.json(watchlists);
};
