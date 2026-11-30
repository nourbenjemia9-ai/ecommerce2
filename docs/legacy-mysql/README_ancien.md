# Full-Stack E-Commerce Application

A complete e-commerce solution built with Spring Boot backend, React frontend, and MySQL database.

## Project Structure

```
ecommerce2/
├── database_script.sql              # Complete database setup
├── backend/                         # Spring Boot application
│   ├── pom.xml                     # Maven dependencies
│   ├── src/main/
│   │   ├── java/com/ecommerce/
│   │   │   ├── EcommerceApplication.java
│   │   │   ├── controller/         # REST API endpoints
│   │   │   ├── service/            # Business logic
│   │   │   ├── repository/         # Database access
│   │   │   ├── model/              # Entity classes
│   │   │   ├── dto/                # Data transfer objects
│   │   │   ├── security/           # JWT & Security
│   │   │   └── config/             # Configuration
│   │   └── resources/
│   │       └── application.properties
│   └── target/                     # Built JAR files
└── frontend/                        # React application
    ├── package.json
    ├── src/
    │   ├── App.js                  # Main component
    │   ├── index.js                # Entry point
    │   ├── api/                    # API calls
    │   ├── components/             # React components
    │   ├── context/                # Context API
    │   ├── pages/                  # Pages
    │   └── styles/                 # Global styles
    └── public/
        └── index.html
```

## Prerequisites

### Backend
- Java 11 or higher
- Maven 3.6+
- MySQL 5.7+ (or XAMPP with MySQL)

### Frontend
- Node.js 14+ and npm 6+

## Database Setup

### Step 1: Start XAMPP
1. Open XAMPP Control Panel
2. Click "Start" for Apache and MySQL services

### Step 2: Create Database
1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Go to the "Import" tab
3. Select `database_script.sql` from the ecommerce2 folder
4. Click "Import"

**Default Credentials:**
```
Admin: admin / admin123
User: john_doe / user123
User: jane_smith / user123
```

## Backend Setup & Run

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Update Configuration (if needed)
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=
```

### Step 3: Build the Project
```bash
mvn clean package
```

### Step 4: Run the Application
```bash
mvn spring-boot:run
```

Or run the JAR file:
```bash
java -jar target/ecommerce-app-1.0.0.jar
```

The backend will start on **http://localhost:5050/api**

### Verify Backend is Running
Visit: `http://localhost:5050/api/categories` - You should see categories data

## Frontend Setup & Run

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The frontend will open at **http://localhost:3000**

### Build for Production
```bash
npm run build
```

## API Documentation

### Base URL
```
http://localhost:8080/api
```

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | User login |
| POST | `/auth/register` | User registration |
| POST | `/auth/validate-token` | Validate JWT token |

### Product Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products (paginated) |
| GET | `/products/{id}` | Get product by ID |
| GET | `/products/category/{categoryId}` | Get products by category |
| GET | `/products/search?keyword=...` | Search products |
| POST | `/products` | Create product (Admin only) |
| PUT | `/products/{id}` | Update product (Admin only) |
| DELETE | `/products/{id}` | Delete product (Admin only) |

### Category Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | Get all categories |
| GET | `/categories/{id}` | Get category by ID |
| POST | `/categories` | Create category (Admin only) |
| PUT | `/categories/{id}` | Update category (Admin only) |
| DELETE | `/categories/{id}` | Delete category (Admin only) |

### Cart Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart/user/{userId}` | Get user's cart items |
| POST | `/cart/add?userId=...&productId=...` | Add to cart |
| PUT | `/cart/update?userId=...&productId=...` | Update quantity |
| DELETE | `/cart/remove?userId=...&productId=...` | Remove from cart |
| DELETE | `/cart/clear?userId=...` | Clear cart |
| GET | `/cart/total/{userId}` | Get cart total |

### Order Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/orders/checkout?userId=...` | Create order from cart |
| GET | `/orders/user/{userId}` | Get user's orders |
| GET | `/orders` | Get all orders (Admin only) |
| GET | `/orders/{orderId}` | Get order details |
| PUT | `/orders/{orderId}/status?status=...` | Update order status (Admin only) |

### Review Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reviews/product/{productId}` | Get product reviews |
| POST | `/reviews` | Add review |
| PUT | `/reviews/{reviewId}` | Update review |
| DELETE | `/reviews/{reviewId}` | Delete review |

### Admin Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/users` | Get all users (paginated) |
| GET | `/admin/users/{id}` | Get user details |
| PUT | `/admin/users/{id}` | Update user |
| DELETE | `/admin/users/{id}/deactivate` | Deactivate user |
| PUT | `/admin/users/{id}/activate` | Activate user |

## Features Implemented

### ✅ Authentication & Authorization
- User registration and login
- JWT token-based authentication
- Role-based access control (ADMIN, USER)
- Automatic token refresh on login

### ✅ Product Management
- Browse all products with pagination
- Search products by name/description
- Filter products by category
- Product detail view with ratings
- Product images from URLs

### ✅ Shopping Cart
- Add/remove items from cart
- Update quantity
- View cart total
- Clear cart

### ✅ Orders
- Create orders from cart
- View order history
- Track order status
- Order details with items

### ✅ Product Reviews
- Add/update product reviews
- View product reviews
- Automatic rating calculation
- User-based review tracking

### ✅ Admin Dashboard
- Dashboard overview with statistics
- Manage products (CRUD)
- Manage categories (CRUD)
- Manage users
- View all orders
- Update order status

### ✅ UI/UX Features
- Responsive design (desktop, tablet, mobile)
- Modern card-based layout
- Smooth animations and transitions
- Toast notifications
- Loading states
- Error handling

## Testing the Application

### Test User Accounts
**Admin Account:**
```
Username: admin
Password: admin123
```

**Regular User:**
```
Username: john_doe
Password: user123
```

### Test Workflow
1. **Register/Login** - Create account or use existing credentials
2. **Browse Products** - View all products or filter by category
3. **Search** - Search for products
4. **Add to Cart** - Add products to shopping cart
5. **View Cart** - Check cart items and total
6. **Checkout** - Create an order with shipping address
7. **View Orders** - Check order history
8. **Leave Review** - Rate products and leave comments
9. **Admin Panel** - Log in as admin to manage content

## Troubleshooting

### Backend Issues

**Port 8080 already in use:**
```bash
# Change port in application.properties
server.port=8081
```

**Database connection error:**
- Ensure MySQL is running in XAMPP
- Check database credentials in application.properties
- Verify ecommerce_db database exists

**JWT Secret Warning:**
- Replace the JWT secret in application.properties for production

### Frontend Issues

**Port 3000 already in use:**
```bash
PORT=3001 npm start
```

**API Connection Errors:**
- Ensure backend is running on port 8080
- Check CORS configuration in SecurityConfig.java
- Verify API_BASE_URL in src/api/axiosConfig.js

**npm install fails:**
```bash
npm cache clean --force
npm install
```

## Environment Variables

### Backend (application.properties)
```properties
# JWT Configuration
app.jwt.secret=YourSecureKeyHere
app.jwt.expiration=86400000

# CORS Configuration
app.cors.allowed-origins=http://localhost:3000,http://localhost:3001
```

### Frontend (.env - optional)
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Database Schema

### Tables Created
1. **users** - User accounts with roles
2. **categories** - Product categories
3. **products** - Product inventory
4. **cart_items** - Shopping cart items
5. **orders** - Customer orders
6. **order_items** - Items in each order
7. **product_reviews** - Product ratings and reviews

## Security Features
- BCrypt password hashing
- JWT token authentication
- CORS protection
- Role-based authorization
- SQL injection prevention (ORM)
- XSS protection in React

## Performance Optimizations
- Pagination on product lists
- Lazy loading of images
- Database indexing
- Query optimization
- Caching strategies
- Responsive design

## Future Enhancements
- Payment gateway integration (Stripe/PayPal)
- Email notifications
- Advanced inventory management
- Product variants and sizes
- Wishlist functionality
- Coupon/discount system
- Advanced analytics
- Multi-language support

## Support & Issues

If you encounter any issues:
1. Check the error messages in console/logs
2. Verify all prerequisites are installed
3. Ensure database is properly set up
4. Check backend/frontend are running
5. Review the troubleshooting section

## License

This project is provided as-is for educational purposes.

## Version
Version 1.0.0 - May 2024
