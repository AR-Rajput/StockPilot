const {showWatchlist} = require("../controllers/watchlistController");
const router = require("express").Router();

router.get("/watchlists", showWatchlist);

module.exports = router;