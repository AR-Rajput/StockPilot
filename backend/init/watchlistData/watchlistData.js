const watchlist = [
  { name: "INFY", price: 1555.45, prevClose: 1480.0 },
  { name: "ONGC", price: 116.8, prevClose: 120.5 },
  { name: "TCS", price: 3194.8, prevClose: 3050.0 },
  { name: "KPITTECH", price: 266.45, prevClose: 245.0 },
  { name: "QUICKHEAL", price: 308.55, prevClose: 320.0 },
  { name: "WIPRO", price: 577.75, prevClose: 550.0 },
  { name: "M&M", price: 779.8, prevClose: 800.0 },
  { name: "RELIANCE", price: 2112.4, prevClose: 2050.0 },
  { name: "HUL", price: 512.4, prevClose: 525.0 },
  { name: "HDFCBANK", price: 1522.35, prevClose: 1383.4 },
  { name: "ICICIBANK", price: 1085.6, prevClose: 1050.0 },
  { name: "SBIN", price: 430.2, prevClose: 324.35 },
  { name: "AXISBANK", price: 1120.5, prevClose: 1050.0 },
  { name: "KOTAKBANK", price: 1825.3, prevClose: 1750.0 },
  { name: "HCLTECH", price: 1580.75, prevClose: 1450.0 },
  { name: "TECHM", price: 1390.2, prevClose: 1250.0 },
  { name: "TATAMOTORS", price: 920.4, prevClose: 850.0 },
  { name: "MARUTI", price: 11250.6, prevClose: 10500.0 },
  { name: "ITC", price: 207.9, prevClose: 202.0 },
  { name: "NESTLEIND", price: 2315.5, prevClose: 2200.0 },
  { name: "TATAPOWER", price: 124.15, prevClose: 104.2 },
  { name: "NTPC", price: 345.8, prevClose: 320.0 },
  { name: "ADANIENT", price: 2680.5, prevClose: 2500.0 },
  { name: "SUNPHARMA", price: 1525.75, prevClose: 1450.0 },
  { name: "DRREDDY", price: 6120.4, prevClose: 5800.0 },
];

// Calculate percentage change and whether the stock is down
const updatedWatchlist = watchlist.map((stock) => {
  const percent =
    ((stock.price - stock.prevClose) / stock.prevClose) * 100;

  return {
    ...stock,
    percent: `${percent.toFixed(2)}%`,
    isDown: percent < 0,
  };
});

module.exports = updatedWatchlist;
