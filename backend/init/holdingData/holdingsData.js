const holdings = [
  { name: "BHARTIARTL", qty: 2, prevClose: 538.05, price: 541.15 },
  { name: "HDFCBANK", qty: 2, prevClose: 1383.4, price: 1522.35 },
  { name: "HINDUNILVR", qty: 1, prevClose: 2335.85, price: 2417.4 },
  { name: "INFY", qty: 1, prevClose: 1350.5, price: 1555.45 },
  { name: "ITC", qty: 5, prevClose: 202.0, price: 207.9 },
  { name: "KPITTECH", qty: 5, prevClose: 250.3, price: 266.45 },
  { name: "M&M", qty: 2, prevClose: 809.9, price: 779.8 },
  { name: "RELIANCE", qty: 1, prevClose: 2193.7, price: 2112.4 },
  { name: "SBIN", qty: 4, prevClose: 324.35, price: 430.2 },
  { name: "SGBMAY29", qty: 2, prevClose: 4727.0, price: 4719.0 },
  { name: "TATAPOWER", qty: 5, prevClose: 104.2, price: 124.15 },
  { name: "TCS", qty: 1, prevClose: 3041.7, price: 3194.8 },
  { name: "WIPRO", qty: 4, prevClose: 489.3, price: 577.75 },
];

const updatedHoldings = holdings.map((stock) => {
  const curValue = stock.qty * stock.price;
  const net = stock.qty * (stock.price - stock.prevClose);
  const percent = ((stock.price - stock.prevClose) / stock.prevClose) * 100;

  return {
    ...stock,
    curValue: `${curValue.toFixed(2)}`,
    net: `${net.toFixed(2)}`,
    percent:`${percent.toFixed(2)}%`,
    isDown: net < 0,
  };
});

module.exports = updatedHoldings;
