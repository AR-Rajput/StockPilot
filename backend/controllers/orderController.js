const Order = require("../models/order");
const Holding = require("../models/holding");
const Watchlist = require("../models/watchlist");

module.exports.showOrders = async (req, res) => {
  try {
    const orders = await Order.find({ owner: req.user.id }).sort({
      createdAt: -1,
    });

    return res.status(200).json(orders);
  } catch (error) {
    console.error("Fetch orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

module.exports.NewOrder = async (req, res) => {
  try {
    const { name, qty } = req.body;

    // 1. Validate quantity
    if (!Number.isInteger(qty) || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid quantity",
      });
    }

    // 2. Get logged-in user's ID from JWT
    const id = req.user.id;

    // 3. Find the stock in Watchlist
    const stock = await Watchlist.findOne({ name });

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: "Stock not found in Watchlist",
      });
    }

    //4. Check if stock is already purchased
    const existingHolding = await Holding.findOne({
      owner: id,
      name: stock.name,
    });

    if (existingHolding) {
      return res.status(409).json({
        success: false,
        message: "Stock already purchased",
      });
    }

    // 5. Calculate purchase values using backend data
    const purchasePrice = stock.price;
    const ltp = stock.prevClose;

    const totalPrice = purchasePrice * qty;
    const currentValue = ltp * qty;

    const profitLoss = currentValue - totalPrice;

    const percentage = (profitLoss / totalPrice) * 100;

    //5. Save the holding
    const newHolding = new Holding({
      owner: id,
      name: stock.name,
      qty: qty,
      price: stock.price,
      prevClose: stock.prevClose,
      curValue: currentValue,
      net: profitLoss.toFixed(2),
      percent: `${percentage.toFixed(2)}%`,
      isDown: profitLoss < 0,
    });

    await newHolding.save();

    try {
      //Save the Order
      await Order.create({
        owner: id,
        name: stock.name,
        mode: "BUY",
        qty: qty,
      });
    } catch (orderError) {
      await Holding.deleteOne({ _id: newHolding._id });
      throw orderError;
    }

    return res
      .status(201)
      .json({ success: true, message: "Stock purchased successfully" });
  } catch (error) {
    console.error("Buy order error:", error);

    // Handle duplicate holding index
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Stock already purchased",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Purchase failed",
    });
  }
};

module.exports.sellStock = async (req, res) => {
  try {
    const { name, qty } = req.body;
    const userId = req.user.id;

    if (!Number.isInteger(qty) || qty <= 0) {
      return res.status(400).json({ success: false, message: "Please enter a valid quantity" });
    }

    const holding = await Holding.findOne({ owner: userId, name });

    if (!holding) {
      return res.status(404).json({ success: false, message: "Stock not found in holdings" });
    }

    if (qty > holding.qty) {
      return res.status(400).json({
        success: false,
        message: `You only have ${holding.qty} shares available.`,
      });
    }

    
    const order = await Order.create({ owner: userId, name: holding.name, mode: "SELL", qty });


    try {
      holding.qty -= qty;

      if (holding.qty === 0) {
        await holding.deleteOne();
      } else {
        const invested = holding.price * holding.qty;
        const currentValue = holding.prevClose * holding.qty;
        const profitLoss = currentValue - invested;

        holding.curValue = currentValue;
        holding.net = profitLoss.toFixed(2);
        holding.percent = `${((profitLoss / invested) * 100).toFixed(2)}%`;
        holding.isDown = profitLoss < 0;

        await holding.save();
      }
    } catch (holdingError) {
      await Order.deleteOne({ _id: order._id });
      throw holdingError;
    }

    return res.status(201).json({ success: true, message: "Stock sold successfully" });
  } catch (error) {
    console.error("Error selling stock:", error);
    return res.status(500).json({ success: false, message: "Failed to sell stock" });
  }
};


module.exports.buyMore = async (req, res) => {
  try {
    const { name, qty } = req.body;
    const userId = req.user.id;

    // 1. Validate quantity
    if (!Number.isInteger(qty) || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid quantity",
      });
    }

    // 2. Find existing holding
    const holding = await Holding.findOne({
      owner: userId,
      name,
    });

    if (!holding) {
      return res.status(404).json({
        success: false,
        message: "Stock not found in holdings",
      });
    }

    // 3. Get stock details from Watchlist
    const stock = await Watchlist.findOne({ name });

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: "Stock not found in Watchlist",
      });
    }

    // 4. Calculate updated holding values
    const oldQty = holding.qty;
    const newQty = oldQty + qty;

    const currentValue = stock.prevClose * newQty;
    const invested = stock.price * newQty;

    const profitLoss = currentValue - invested;
    const percentage = (profitLoss / invested) * 100;

    // Preserve old values for rollback
    const oldValues = {
      qty: holding.qty,
      price: holding.price,
      prevClose: holding.prevClose,
      curValue: holding.curValue,
      net: holding.net,
      percent: holding.percent,
      isDown: holding.isDown,
    };

    // 5. Update existing Holding
    holding.qty = newQty;
    holding.price = stock.price;
    holding.prevClose = stock.prevClose;
    holding.curValue = currentValue.toFixed(2);
    holding.net = profitLoss.toFixed(2);
    holding.percent = `${percentage.toFixed(2)}%`;
    holding.isDown = profitLoss < 0;

    await holding.save();

    try {
      // 6. Create a new BUY Order
      await Order.create({
        owner: userId,
        name: stock.name,
        mode: "BUY",
        qty,
      });

    } catch (orderError) {

      // 7. Roll back Holding if Order creation fails
      Object.assign(holding, oldValues);
      await holding.save();

      throw orderError;
    }

    return res.status(200).json({
      success: true,
      message: "Additional shares purchased successfully",
    });

  } catch (error) {
    console.error("Buy More error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to purchase additional shares",
    });
  }
};
