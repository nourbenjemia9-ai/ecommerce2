# QUICK START GUIDE

## ⚡ Get Up and Running in 5 Minutes

### 1️⃣ DATABASE SETUP (2 minutes)

**A. Open phpMyAdmin**
- Go to: `http://localhost/phpmyadmin`
- (Make sure MySQL is running in XAMPP)

**B. Import Database**
- Click "Import" tab
- Select: `database_script.sql` file
- Click "Import" button
- ✅ Done! Database is ready

**Test Data Ready:**
```
Admin: admin / admin123
User: john_doe / user123
```

---

### 2️⃣ START BACKEND (2 minutes)

**A. Open Terminal/PowerShell**
```bash
cd backend
```

**B. Run Backend**
```bash
mvn spring-boot:run
```

**Wait for:** `Started EcommerceApplication in...`

✅ Backend running at: `http://localhost:5050/api`

---

### 3️⃣ START FRONTEND (1 minute)

**A. Open New Terminal/PowerShell**
```bash
cd frontend
npm install
npm start
```

**Wait for:** Browser opens automatically

✅ Frontend running at: `http://localhost:3000`

---

## 🎯 Test the Application

### Login & Test as Admin:
1. Click "Login"
2. Username: `admin`
3. Password: `admin123`
4. Click "Dashboard" in navbar
5. See admin dashboard with stats

### Login & Test as User:
1. Click "Logout" (if logged in)
2. Click "Login"
3. Username: `john_doe`
4. Password: `user123`
5. Browse products → Add to cart → Checkout

---

## 📁 KEY FILES LOCATIONS

```
Backend:
- Config: src/main/resources/application.properties
- Models: src/main/java/com/ecommerce/model/
- APIs: src/main/java/com/ecommerce/controller/

Frontend:
- Main App: src/App.js
- API calls: src/api/apiServices.js
- Auth context: src/context/AuthContext.js
- Pages: src/pages/
```

---

## 🔧 TROUBLESHOOTING

**Backend won't start?**
- Make sure MySQL is running
- Check database exists: `ecommerce_db`
- Port 8080 free? Change in application.properties

**Frontend won't start?**
- Port 3000 free? Try: `PORT=3001 npm start`
- Delete node_modules: `rm -r node_modules` then `npm install`

**API not responding?**
- Ensure backend is running on :8080
- Check browser console for errors
- Try visiting: http://localhost:8080/api/categories

---

## 🚀 NEXT STEPS

1. **Explore Admin Dashboard** - Add products, manage categories
2. **Test Shopping Cart** - Add items, proceed to checkout
3. **Check Order History** - View placed orders
4. **Leave Product Reviews** - Rate products

---

## 📚 PROJECT FILES CREATED

✅ Database Script: `database_script.sql`

✅ Backend (50+ files):
- 7 Entity Models
- 8 DTOs
- 6 Repositories
- 6 Services
- 7 Controllers
- Security & Config files
- Main Application class

✅ Frontend (20+ files):
- API service layer
- Auth context
- Layout components (Navbar, Footer)
- Auth pages (Login, Register)
- Public pages (Home, Products)
- Admin pages (Dashboard)
- Global styles & component styles

✅ Documentation: `README.md`, `QUICK_START.md`

---

## 💡 PRO TIPS

- **Clear JWT Token**: Open DevTools → Application → Clear localStorage
- **Reset Database**: Delete and re-import `database_script.sql`
- **Test Sample Data**: All 15 products with images are pre-loaded
- **API Testing**: Use Postman with Bearer Token from login response

---

## ✨ FEATURES INCLUDED

✅ User Authentication (JWT)  
✅ Product Browsing & Search  
✅ Category Filtering  
✅ Shopping Cart  
✅ Checkout & Orders  
✅ Product Reviews  
✅ Admin Dashboard  
✅ Admin CRUD Operations  
✅ Responsive Design  
✅ Toast Notifications  

---

**Everything is ready to use! Just follow the 3 setup steps above.** 🎉

Have fun! 🚀
