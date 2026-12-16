# 🗺️ Organic Vegetables Online Store - Sitemap

## Application Navigation Structure

```
🏠 HOME (/)
│
├── 🔐 LOGIN (/login)
│   ├── Admin/Seller Login → /admin/dashboard
│   ├── Customer Login → /consumer/dashboard
│   └── Driver Login → /driver/dashboard
│
├── 📝 REGISTER (/register)
│   ├── Admin/Seller Registration
│   ├── Customer Registration
│   └── Driver Registration
│
├── 👨‍💼 ADMIN DASHBOARD (/admin/*)
│   │
│   ├── 📊 Dashboard (/admin/dashboard)
│   │   ├── Overview Statistics
│   │   ├── Recent Activity
│   │   └── Quick Actions
│   │
│   ├── 🥬 Manage Vegetables (/admin/vegetables)
│   │   ├── View All Vegetables
│   │   ├── Add New Vegetable
│   │   ├── Edit Vegetable
│   │   ├── Delete Vegetable
│   │   └── Toggle Availability
│   │
│   ├── 📦 Manage Orders (/admin/orders)
│   │   ├── View All Orders
│   │   ├── Assign Driver to Order
│   │   ├── Update Order Status
│   │   └── View Order Details
│   │
│   ├── 🚚 Manage Drivers (/admin/drivers)
│   │   ├── View All Drivers
│   │   ├── Add New Driver
│   │   ├── View Driver Statistics
│   │   └── Manage Driver Status
│   │
│   └── 👥 Manage Customers (/admin/customers)
│       ├── View All Customers
│       ├── Filter Customers
│       ├── View Customer Details
│       └── View Order History
│
├── 🛒 CONSUMER DASHBOARD (/consumer/*)
│   │
│   ├── 📊 Dashboard (/consumer/dashboard)
│   │   ├── Order Statistics
│   │   ├── Recent Orders
│   │   └── Quick Actions
│   │
│   ├── 🥬 Browse Vegetables (/consumer/vegetables)
│   │   ├── View All Vegetables
│   │   ├── Search Vegetables
│   │   ├── Sort & Filter
│   │   ├── View Details
│   │   └── Add to Cart
│   │
│   ├── 🛒 Shopping Cart (/consumer/cart)
│   │   ├── View Cart Items
│   │   ├── Update Quantities
│   │   ├── Remove Items
│   │   ├── Enter Delivery Address
│   │   └── Place Order
│   │
│   ├── 📦 Order History (/consumer/orders)
│   │   ├── View All Orders
│   │   ├── Track Order Status
│   │   └── View Order Details
│   │
│   └── 📅 Subscriptions (/consumer/subscription)
│       ├── View Available Plans
│       ├── Subscribe to Plan
│       ├── Manage Active Subscriptions
│       └── Cancel Subscription
│
└── 🚚 DRIVER DASHBOARD (/driver/*)
    │
    ├── 📊 Dashboard (/driver/dashboard)
    │   ├── Delivery Statistics
    │   ├── Today's Schedule
    │   └── Quick Actions
    │
    ├── 📦 Assigned Orders (/driver/orders)
    │   ├── View Assigned Orders
    │   ├── View Customer Details
    │   ├── View Delivery Address
    │   ├── Start Delivery
    │   └── Complete Delivery
    │
    └── 📜 Delivery History (/driver/history)
        ├── View Completed Deliveries
        ├── Filter by Date
        ├── View Earnings
        └── View Statistics
```

## User Journey Maps

### 🛒 Consumer Journey

```
1. Homepage
   ↓
2. Register/Login
   ↓
3. Browse Vegetables
   ↓
4. Add to Cart
   ↓
5. View Cart
   ↓
6. Checkout (Enter Address)
   ↓
7. Place Order
   ↓
8. View Order History
   ↓
9. Track Delivery Status
```

### 👨‍💼 Admin Journey

```
1. Login as Admin
   ↓
2. View Dashboard
   ↓
3. Add/Manage Vegetables
   ↓
4. View New Orders
   ↓
5. Assign Driver to Order
   ↓
6. Track Order Status
   ↓
7. View Customer Data
   ↓
8. Manage Subscriptions
```

### 🚚 Driver Journey

```
1. Login as Driver
   ↓
2. View Dashboard
   ↓
3. Check Assigned Orders
   ↓
4. View Customer Details & Address
   ↓
5. Start Delivery
   ↓
6. Complete Delivery
   ↓
7. View Delivery History
   ↓
8. Track Earnings
```

## Page Components Breakdown

### 🏠 Homepage
- Hero Section with CTA
- Features Grid (6 features)
- How It Works Section
- Call to Action
- Navigation Bar
- Footer

### 🔐 Login Page
- Login Form
- User Type Selection
- Email & Password Fields
- Remember Me Option
- Link to Registration

### 📝 Registration Page
- Registration Form
- User Type Selection
- Name, Email, Phone, Password
- Address (for Consumers)
- Link to Login

### 📊 Dashboards (All Roles)
- Statistics Cards
- Quick Action Buttons
- Recent Activity/Orders
- Navigation Menu
- User Profile Section

### 🥬 Vegetables Management
- Vegetables Grid/List
- Search & Filter Bar
- Add/Edit Modal
- Delete Confirmation
- Stock Management

### 📦 Order Management
- Orders Table
- Status Indicators
- Filter Options
- Order Details Modal
- Driver Assignment

### 🛒 Shopping Cart
- Cart Items List
- Quantity Adjusters
- Remove Button
- Order Summary
- Checkout Form

### 📅 Subscriptions
- Plans Grid
- Subscription Details
- Active Subscriptions
- Cancel Option
- Pricing Information

## Navigation Components

### 🧭 Navbar (Role-Based)

**Public (Not Logged In)**
- Logo
- Home
- Login
- Register

**Admin**
- Logo
- Dashboard
- Vegetables
- Orders
- Drivers
- Customers
- User Name
- Logout

**Consumer**
- Logo
- Dashboard
- Shop
- Cart (with icon)
- My Orders
- Subscription
- User Name
- Logout

**Driver**
- Logo
- Dashboard
- Assigned Orders
- Delivery History
- User Name
- Logout

### 📄 Footer (All Pages)
- About Us
- Quick Links
- Contact Info
- Social Media Links
- Copyright

## Route Structure

```javascript
PUBLIC ROUTES:
/                    → HomePage
/login              → Login
/register           → Register

ADMIN ROUTES:
/admin/dashboard    → AdminDashboard
/admin/vegetables   → ManageVegetables
/admin/orders       → ManageOrders
/admin/drivers      → ManageDrivers
/admin/customers    → ManageCustomers

CONSUMER ROUTES:
/consumer/dashboard    → ConsumerDashboard
/consumer/vegetables   → VegetablesList
/consumer/cart         → Cart
/consumer/orders       → OrderHistory
/consumer/subscription → Subscription

DRIVER ROUTES:
/driver/dashboard   → DriverDashboard
/driver/orders      → AssignedOrders
/driver/history     → DeliveryHistory

CATCH-ALL:
*                   → Redirect to /
```

## Access Control Matrix

| Route                    | Public | Admin | Consumer | Driver |
|--------------------------|--------|-------|----------|--------|
| /                        | ✅     | ✅    | ✅       | ✅     |
| /login                   | ✅     | ❌    | ❌       | ❌     |
| /register                | ✅     | ❌    | ❌       | ❌     |
| /admin/*                 | ❌     | ✅    | ❌       | ❌     |
| /consumer/*              | ❌     | ❌    | ✅       | ❌     |
| /driver/*                | ❌     | ❌    | ❌       | ✅     |

## Interaction Flow Diagram

```
┌─────────────┐
│   User      │
└──────┬──────┘
       │
       ├──► Register ──► Login ──► Role Check ──┬──► Admin Dashboard
       │                                        │
       │                                        ├──► Consumer Dashboard
       │                                        │
       │                                        └──► Driver Dashboard
       │
       └──► Browse (Public) ──► Login Required ──► Consumer Features
```

## Data Flow

```
User Action → Component → State Update → UI Update
                    ↓
            (Future: API Call)
                    ↓
            Backend (Django)
                    ↓
            Database (MySQL)
```

---

**Navigation Note**: All routes use React Router DOM for client-side routing, providing seamless page transitions without full page reloads.
