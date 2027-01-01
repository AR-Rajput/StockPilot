# StockPilot – Stock Portfolio Management Platform

StockPilot is a full-stack stock portfolio management application built using the MERN stack. It provides users with a simple interface to explore stocks, manage their holdings, track portfolio performance, and maintain a history of their stock transactions.

## Features

- **User Authentication:** Secure signup and login using JWT authentication and HTTP-only cookies.
- **Market Watch:** Browse available stocks and view their displayed prices and price changes.
- **Stock Watchlist:** Explore and monitor stocks in the watchlist.
- **Buy Stocks:** Purchase stocks by specifying the desired quantity.
- **Buy More:** Increase the quantity of an existing stock holding.
- **Sell Stocks:** Sell a portion or the entire quantity of an existing holding.
- **Portfolio Management:** View holdings, investment value, current value, and profit or loss.
- **Order History:** Track BUY and SELL transactions with relevant order details.
- **Dashboard:** Manage portfolio activities through a centralized dashboard.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Bootstrap
- React Router DOM
- Axios
- React Toastify
- Chart.js

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Cookie Parser
- CORS

## Project Structure

```text
StockPilot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AR-Rajput/StockPilot.git
cd StockPilot
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret_key
```

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:4000
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Authentication

StockPilot uses JWT-based authentication with HTTP-only cookies.

- Users can register and log in.
- Authentication tokens are stored in HTTP-only cookies.
- Protected routes restrict access to authenticated users.
- Users can log out to clear their authentication cookie.

## Portfolio and Transaction Management

StockPilot supports the following transaction operations:

| Operation | Description |
|---|---|
| BUY | Purchase a stock and create a holding. |
| BUY MORE | Increase the quantity of an existing holding. |
| SELL | Sell a partial or complete holding. |

The application maintains transaction records and updates the user's holdings accordingly.

## Important Note

StockPilot is a portfolio management and stock transaction simulation project. It is intended for educational and demonstration purposes and does not execute real stock-market trades or provide financial advice.

## Future Improvements

- Integration with a reliable market-data provider.
- Enhanced portfolio analytics and visualizations.
- Improved transaction reporting.
- Additional portfolio performance metrics.
- Deployment and production optimization.

## Author

**AR-Rajput**

GitHub: https://github.com/AR-Rajput

---

⭐ If you find this project interesting, consider giving the repository a star!