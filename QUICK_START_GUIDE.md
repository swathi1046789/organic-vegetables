# 🚀 Quick Start Guide - Organic Vegetables Online Store

## Getting Started in 3 Steps

### Step 1: Start the Development Server
```bash
cd organic-vegetables-store
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### Step 2: Test Different User Roles

#### Test as Admin/Seller
1. Go to `/login`
2. Select "Admin/Seller" from dropdown
3. Enter any email and password
4. Click Login
5. You'll be redirected to Admin Dashboard

**What you can do:**
- Add/Edit/Delete vegetables
- View and manage orders
- Assign orders to drivers
- Manage drivers
- View customer information

#### Test as Consumer
1. Go to `/register`
2. Fill in the registration form
3. Select "Customer" as user type
4. Click Register
5. Login with your credentials

**What you can do:**
- Browse organic vegetables
- Add items to cart
- Place orders
- Subscribe to weekly deliveries
- View order history
- Track deliveries

#### Test as Driver
1. Go to `/login`
2. Select "Delivery Driver" from dropdown
3. Enter any email and password
4. Click Login
5. You'll be redirected to Driver Dashboard

**What you can do:**
- View assigned orders
- Start deliveries
- Mark orders as completed
- View delivery history
- Track earnings

### Step 3: Explore Key Features

#### Shopping Flow (Consumer)
1. **Browse Vegetables**: `/consumer/vegetables`
   - Search for vegetables
   - Sort by price or name
   - View detailed information

2. **Add to Cart**: 
   - Select quantity
   - Click "Add to Cart"
   - See success notification

3. **Checkout**: `/consumer/cart`
   - Review cart items
   - Update quantities
   - Enter delivery address
   - Place order

4. **Track Order**: `/consumer/orders`
   - View order status
   - See delivery details

#### Admin Operations
1. **Manage Vegetables**: `/admin/vegetables`
   - Click "Add New Vegetable"
   - Fill in details (name, price, stock, etc.)
   - Click "Add Vegetable"

2. **Manage Orders**: `/admin/orders`
   - View all orders
   - Assign drivers to pending orders
   - Track order status

3. **Manage Drivers**: `/admin/drivers`
   - Add new drivers
   - View driver statistics
   - Manage availability

#### Driver Operations
1. **View Assigned Orders**: `/driver/orders`
   - See all assigned deliveries
   - View customer details
   - Start delivery
   - Mark as completed

2. **View History**: `/driver/history`
   - See completed deliveries
   - Track earnings
   - Filter by date

## 📱 Navigation Routes

### Public Routes
- `/` - Home Page
- `/login` - Login Page
- `/register` - Registration Page

### Admin Routes
- `/admin/dashboard` - Admin Dashboard
- `/admin/vegetables` - Manage Vegetables
- `/admin/orders` - Manage Orders
- `/admin/drivers` - Manage Drivers
- `/admin/customers` - View Customers

### Consumer Routes
- `/consumer/dashboard` - Consumer Dashboard
- `/consumer/vegetables` - Browse Vegetables
- `/consumer/cart` - Shopping Cart
- `/consumer/orders` - Order History
- `/consumer/subscription` - Subscription Plans

### Driver Routes
- `/driver/dashboard` - Driver Dashboard
- `/driver/orders` - Assigned Orders
- `/driver/history` - Delivery History

## 🎨 Design Features

### Color Scheme
- Primary Green: `#2e7d32`
- Light Green: `#4caf50`
- Background Green: `#e8f5e9`
- White: `#ffffff`

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Responsive font sizes
- Clear hierarchy

### Responsive Breakpoints
- Desktop: > 768px
- Mobile: < 768px

## 💡 Tips for Testing

1. **Mock Data**: The app uses localStorage for data persistence. All data is stored locally in your browser.

2. **Multiple Users**: 
   - Open multiple browser windows/incognito tabs
   - Test different user roles simultaneously

3. **Clear Data**: 
   - Open browser console (F12)
   - Type: `localStorage.clear()`
   - Refresh the page

4. **Test Workflow**:
   ```
   Admin adds vegetables → 
   Consumer browses & orders → 
   Admin assigns to driver → 
   Driver delivers → 
   Consumer sees order history
   ```

## 🔧 Troubleshooting

### App won't start?
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

### Port 3000 already in use?
```bash
# The app will prompt to use a different port
# Or kill the process using port 3000
```

### Styling issues?
- Clear browser cache
- Hard refresh (Ctrl + Shift + R)

## 📝 Sample Test Data

### Sample Vegetables
- Organic Tomatoes - $3.99/kg
- Fresh Spinach - $2.49/bunch
- Organic Carrots - $1.99/kg
- Fresh Broccoli - $3.49/piece
- Bell Peppers - $4.99/kg

### Sample Orders
Orders are generated when consumers complete checkout

### Sample Drivers
Add drivers through Admin Dashboard

## 🎯 Next Steps

1. **Backend Integration**: Connect to Django REST API
2. **Database**: Set up MySQL database
3. **Authentication**: Implement JWT authentication
4. **Payment**: Integrate payment gateway
5. **Deployment**: Deploy to production

## 📚 Learn More

- [React Documentation](https://reactjs.org/)
- [React Router](https://reactrouter.com/)
- [Create React App](https://create-react-app.dev/)

---

**Happy Testing! 🥬🚀**
