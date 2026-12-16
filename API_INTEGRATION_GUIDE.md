# 🔌 API Integration Guide

This guide outlines how to integrate the Django REST Framework backend with the React frontend.

## 📋 Backend API Endpoints (To be implemented)

### Authentication Endpoints

#### Register User
```
POST /api/auth/register/
Body: {
  "name": "string",
  "email": "string",
  "phone": "string",
  "password": "string",
  "user_type": "admin|consumer|driver",
  "address": "string" (optional for consumer)
}
Response: {
  "user": {...},
  "token": "jwt_token"
}
```

#### Login
```
POST /api/auth/login/
Body: {
  "email": "string",
  "password": "string",
  "user_type": "admin|consumer|driver"
}
Response: {
  "user": {...},
  "token": "jwt_token"
}
```

#### Logout
```
POST /api/auth/logout/
Headers: Authorization: Bearer <token>
Response: { "message": "Logged out successfully" }
```

### Vegetable Endpoints

#### Get All Vegetables
```
GET /api/vegetables/
Query params: ?search=tomato&sort=price&available=true
Response: [
  {
    "id": 1,
    "name": "Organic Tomatoes",
    "description": "...",
    "price": 3.99,
    "unit": "kg",
    "stock": 50,
    "available": true,
    "image_url": "..."
  }
]
```

#### Get Single Vegetable
```
GET /api/vegetables/{id}/
Response: { vegetable details }
```

#### Create Vegetable (Admin only)
```
POST /api/vegetables/
Headers: Authorization: Bearer <token>
Body: {
  "name": "string",
  "description": "string",
  "price": float,
  "unit": "kg|piece|bunch|pack",
  "stock": integer,
  "image": file
}
Response: { created vegetable }
```

#### Update Vegetable (Admin only)
```
PUT /api/vegetables/{id}/
Headers: Authorization: Bearer <token>
Body: { updated fields }
Response: { updated vegetable }
```

#### Delete Vegetable (Admin only)
```
DELETE /api/vegetables/{id}/
Headers: Authorization: Bearer <token>
Response: { "message": "Deleted successfully" }
```

### Order Endpoints

#### Get All Orders
```
GET /api/orders/
Headers: Authorization: Bearer <token>
Query params: ?status=pending&customer=1
Response: [ order list ]
```

#### Get Order by ID
```
GET /api/orders/{id}/
Headers: Authorization: Bearer <token>
Response: {
  "id": 1,
  "customer": {...},
  "items": [...],
  "total": 25.50,
  "status": "pending|assigned|in_delivery|delivered|cancelled",
  "address": "...",
  "driver": {...},
  "created_at": "...",
  "updated_at": "..."
}
```

#### Create Order (Consumer)
```
POST /api/orders/
Headers: Authorization: Bearer <token>
Body: {
  "items": [
    {"vegetable_id": 1, "quantity": 2},
    {"vegetable_id": 3, "quantity": 1}
  ],
  "address": "string",
  "delivery_notes": "string" (optional)
}
Response: { created order }
```

#### Update Order Status (Admin/Driver)
```
PATCH /api/orders/{id}/status/
Headers: Authorization: Bearer <token>
Body: {
  "status": "assigned|in_delivery|delivered|cancelled"
}
Response: { updated order }
```

#### Assign Driver to Order (Admin)
```
PATCH /api/orders/{id}/assign-driver/
Headers: Authorization: Bearer <token>
Body: {
  "driver_id": 1
}
Response: { updated order }
```

### Driver Endpoints

#### Get All Drivers (Admin)
```
GET /api/drivers/
Headers: Authorization: Bearer <token>
Query params: ?status=available
Response: [ driver list ]
```

#### Get Driver Details
```
GET /api/drivers/{id}/
Headers: Authorization: Bearer <token>
Response: { driver details with stats }
```

#### Create Driver (Admin)
```
POST /api/drivers/
Headers: Authorization: Bearer <token>
Body: {
  "name": "string",
  "email": "string",
  "phone": "string",
  "password": "string"
}
Response: { created driver }
```

#### Update Driver Status
```
PATCH /api/drivers/{id}/status/
Headers: Authorization: Bearer <token>
Body: {
  "status": "available|busy"
}
Response: { updated driver }
```

### Customer Endpoints

#### Get All Customers (Admin)
```
GET /api/customers/
Headers: Authorization: Bearer <token>
Query params: ?subscription=true
Response: [ customer list ]
```

#### Get Customer Details
```
GET /api/customers/{id}/
Headers: Authorization: Bearer <token>
Response: { customer details with order history }
```

### Subscription Endpoints

#### Get Subscription Plans
```
GET /api/subscriptions/plans/
Response: [ subscription plans ]
```

#### Create Subscription (Consumer)
```
POST /api/subscriptions/
Headers: Authorization: Bearer <token>
Body: {
  "plan_id": 1,
  "frequency": "weekly|biweekly|monthly",
  "start_date": "2024-01-20"
}
Response: { created subscription }
```

#### Get User Subscriptions
```
GET /api/subscriptions/my-subscriptions/
Headers: Authorization: Bearer <token>
Response: [ user's subscriptions ]
```

#### Cancel Subscription
```
DELETE /api/subscriptions/{id}/
Headers: Authorization: Bearer <token>
Response: { "message": "Cancelled successfully" }
```

## 🔧 Frontend Integration Steps

### 1. Create API Service File

Create `src/services/api.js`:

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api'; // Django backend URL

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 2. Create API Functions

Create `src/services/vegetableService.js`:

```javascript
import api from './api';

export const vegetableService = {
  getAll: (params) => api.get('/vegetables/', { params }),
  
  getById: (id) => api.get(`/vegetables/${id}/`),
  
  create: (data) => api.post('/vegetables/', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  update: (id, data) => api.put(`/vegetables/${id}/`, data),
  
  delete: (id) => api.delete(`/vegetables/${id}/`)
};
```

Create `src/services/authService.js`:

```javascript
import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register/', data),
  
  login: (data) => api.post('/auth/login/', data),
  
  logout: () => api.post('/auth/logout/')
};
```

Create `src/services/orderService.js`:

```javascript
import api from './api';

export const orderService = {
  getAll: (params) => api.get('/orders/', { params }),
  
  getById: (id) => api.get(`/orders/${id}/`),
  
  create: (data) => api.post('/orders/', data),
  
  updateStatus: (id, status) => 
    api.patch(`/orders/${id}/status/`, { status }),
  
  assignDriver: (id, driverId) => 
    api.patch(`/orders/${id}/assign-driver/`, { driver_id: driverId })
};
```

### 3. Update Components

Example: Update `Login.js`:

```javascript
import { authService } from '../../services/authService';

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  try {
    const response = await authService.login(formData);
    
    // Store token and user info
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('userType', response.data.user.user_type);
    localStorage.setItem('userName', response.data.user.name);
    
    // Navigate based on user type
    switch (response.data.user.user_type) {
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'consumer':
        navigate('/consumer/dashboard');
        break;
      case 'driver':
        navigate('/driver/dashboard');
        break;
    }
  } catch (err) {
    setError(err.response?.data?.message || 'Login failed');
  } finally {
    setLoading(false);
  }
};
```

Example: Update `VegetablesList.js`:

```javascript
import { vegetableService } from '../../services/vegetableService';

useEffect(() => {
  fetchVegetables();
}, []);

const fetchVegetables = async () => {
  try {
    const response = await vegetableService.getAll({
      search: searchTerm,
      sort: sortBy
    });
    setVegetables(response.data);
  } catch (error) {
    console.error('Error fetching vegetables:', error);
  }
};
```

### 4. Environment Variables

Create `.env` file in root:

```
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

Update `api.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
```

## 🔒 Security Considerations

1. **JWT Token Storage**: Store in httpOnly cookies instead of localStorage for better security
2. **CORS**: Configure Django to allow requests from React app
3. **HTTPS**: Use HTTPS in production
4. **Input Validation**: Validate all inputs on backend
5. **Rate Limiting**: Implement rate limiting on API endpoints

## 🧪 Testing API Integration

1. **Use Postman/Insomnia**: Test API endpoints before integrating
2. **Mock API**: Use MSW (Mock Service Worker) for testing
3. **Error Handling**: Test various error scenarios
4. **Loading States**: Implement proper loading indicators

## 📦 Django Backend Setup

```bash
# Install Django and dependencies
pip install django djangorestframework django-cors-headers PyJWT

# Create Django project
django-admin startproject organic_vegetables_backend
cd organic_vegetables_backend

# Create apps
python manage.py startapp users
python manage.py startapp vegetables
python manage.py startapp orders
python manage.py startapp subscriptions
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build folder
```

### Backend (Heroku/AWS)
```bash
# Configure production settings
# Set environment variables
# Deploy Django application
```

---

**Note**: This is a comprehensive guide for future backend integration. Implement endpoints as needed based on your requirements.
