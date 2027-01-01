# StockPilot 📈

**A Stock Portfolio Management Application built using the MERN Stack.**

StockPilot is a web-based stock portfolio management application that allows users to manage their stock investments through an interactive dashboard. Users can create an account, maintain a watchlist, buy and sell stocks, track their holdings, and monitor their orders.

## 🌐 Live Demo
- https://stockpilot-inky-ten.vercel.app/


## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Secure authentication using HTTP-only cookies.
- Protected dashboard routes.
- User logout functionality.

### 📊 Dashboard
- Interactive portfolio dashboard.
- Overview of stock holdings and portfolio information.
- Navigation between different dashboard sections.

### 👁️‍🗨️ Watchlist
- View available stocks.
- Monitor stock prices.
- Initiate buy operations directly from the watchlist.

### 🛒 Buy Stocks
- Purchase stocks by specifying the quantity.
- Automatically calculate the total purchase amount.
- Update user holdings after a successful purchase.
- Record transactions in the Orders section.

### 📈 Holdings Management
- View purchased stocks.
- Track stock quantities and purchase prices.
- Monitor current stock values and profit/loss.

### 💰 Sell Stocks
- Sell stocks from existing holdings.
- Update holdings after a successful sale.
- Maintain transaction records in the Orders section.

### 📋 Orders
- View buy and sell transactions.
- Track order details and transaction history.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| Vite | Frontend development and build tool |
| Bootstrap | Styling and responsive layout |
| React Router DOM | Client-side routing |
| Axios | HTTP requests |
| React Toastify | Notifications |
| Chart.js | Data visualization |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 📁 Project Structure

```text
StockPilot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── LandingPage/
│   │   ├── ...
│   ├── index.html
│   ├── package.json
│   └── vercel.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run StockPilot locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AR-Rajput/StockPilot.git
```

Navigate to the project directory:

```bash
cd StockPilot
```

### 2. Setup the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder and configure the following variables:

```env
PORT=4000
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:4000
```

### 3. Setup the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd StockPilot/frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env.development` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:4000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

### 4. Open the Application

Visit `http://localhost:5173` in your browser to access StockPilot.

## 🔑 Environment Variables

The application uses environment variables to configure the backend and frontend.

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URL` | MongoDB connection string |
| `TOKEN_KEY` | Secret key used for JWT signing |
| `CLIENT_URL` | Frontend origin allowed by CORS |
| `NODE_ENV` | Application environment |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Important:** Never commit `.env` files, database credentials, or JWT secrets to GitHub.

## 🚀 Deployment

StockPilot is deployed using the following platforms:

- **Frontend:** Hosted on Vercel.
- **Backend:** Hosted on Render.
- **Database:** MongoDB Atlas.

The frontend communicates with the deployed backend through the `VITE_API_URL` environment variable. The backend uses environment variables for database connectivity, authentication, and CORS configuration.

## 🔮 Future Improvements

- Integration with live stock market data.
- Advanced portfolio analytics.
- Interactive stock price charts.
- Improved transaction management.
- Additional portfolio performance metrics.
- Enhanced user experience and dashboard features.

## 👨‍💻 Author

**Aditya Rajput**

- GitHub: [@AR-Rajput](https://github.com/AR-Rajput)

---

⭐ If you find this project interesting, consider giving it a star!

**StockPilot — Manage Your Portfolio Smarter.**