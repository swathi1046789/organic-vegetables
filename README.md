# 🥬 Organic Vegetables Online Store

A complete e-commerce web application for selling organic vegetables with separate dashboards for Admin/Seller, Consumer, and Driver roles.

## 🚀 Features

### Admin/Seller Dashboard
- Register and login
- Add, update, and delete vegetables
- Manage vegetable prices and availability
- View customer details
- Manage customer subscriptions
- Add and manage delivery drivers
- View and manage orders
- Assign orders to drivers
- Track order status

### Consumer Dashboard
- Register and login
- View available organic vegetables
- Search and filter vegetables
- View vegetable prices and descriptions
- Add vegetables to shopping cart
- Place orders
- Choose delivery addresses
- Subscribe to regular vegetable deliveries
- View order history
- Track delivery status

### Driver Dashboard
- Login
- View assigned orders
- View customer details and delivery addresses
- Accept assigned deliveries
- Update delivery status
- View completed deliveries
- Track earnings

## 🛠️ Technology Stack

### Frontend
- **React.js** (Create React App)
- **React Router DOM** for navigation
- **Axios** for HTTP requests
- **CSS3** for styling

### Backend (To be implemented)
- **Python**
- **Django REST Framework**
- **MySQL Database**

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd organic-vegetables-store
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📱 Application Structure

```
organic-vegetables-store/
├── public/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   ├── Login.css
│   │   │   └── Register.js
│   │   └── Common/
│   │       ├── Navbar.js
│   │       ├── Navbar.css
│   │       ├── Footer.js
│   │       └── Footer.css
│   ├── pages/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AdminDashboard.css
│   │   │   ├── ManageVegetables.js
│   │   │   ├── ManageOrders.js
│   │   │   ├── ManageDrivers.js
│   │   │   └── ManageCustomers.js
│   │   ├── Consumer/
│   │   │   ├── ConsumerDashboard.js
│   │   │   ├── VegetablesList.js
│   │   │   ├── VegetablesList.css
│   │   │   ├── Cart.js
│   │   │   ├── OrderHistory.js
│   │   │   └── Subscription.js
│   │   ├── Driver/
│   │   │   ├── DriverDashboard.js
│   │   │   ├── AssignedOrders.js
│   │   │   └── DeliveryHistory.js
│   │   ├── HomePage.js
│   │   └── HomePage.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## 🎨 Design Features

- **Color Scheme**: Green and white theme representing organic and fresh
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean and intuitive user interface
- **Interactive Elements**: Smooth animations and transitions

## 🔐 User Roles

### 1. Admin/Seller
- Login at `/login` and select "Admin/Seller"
- Access dashboard at `/admin/dashboard`

### 2. Consumer
- Register at `/register` as "Customer"
- Login and access dashboard at `/consumer/dashboard`

### 3. Driver
- Register at `/register` as "Delivery Driver"
- Login and access dashboard at `/driver/dashboard`

## 📝 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Note: this is a one-way operation!**

## 🌟 Key Features Implementation

### Shopping Cart
- Add/remove items
- Update quantities
- Calculate totals
- Persist cart in localStorage

### Order Management
- Place orders
- Track order status
- View order history
- Assign drivers to orders

### Subscription System
- Multiple subscription plans
- Weekly delivery options
- Manage active subscriptions

### Search & Filter
- Search vegetables by name
- Sort by price or name
- Filter by availability

## 🔄 Future Enhancements

1. **Backend Integration**
   - Django REST API
   - MySQL database
   - User authentication with JWT
   - Real-time order tracking

2. **Payment Gateway**
   - Stripe/PayPal integration
   - Multiple payment methods

3. **Notifications**
   - Email notifications
   - SMS alerts
   - Push notifications

4. **Advanced Features**
   - Product reviews and ratings
   - Wishlist functionality
   - Referral program
   - Loyalty points

5. **Analytics**
   - Sales reports
   - Customer insights
   - Delivery performance metrics

## 📧 Contact

For questions or support, please contact:
- Email: info@organicveggies.com
- Phone: +1 (555) 123-4567

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ for healthy living and organic farming**
