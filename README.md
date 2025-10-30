# 🛒 Vibe Commerce | Backend (Node + Express + MongoDB)

This is the **backend** for the Mock E-Commerce Cart app built for the **Vibe Commerce assignment**.  
It provides RESTful APIs for products, cart operations, and mock checkout functionality.

---

## 🚀 Features

- REST API endpoints for:
  - Product CRUD (mock data)
  - Cart management (add, delete, clear)
  - Checkout (mock receipt)
- MongoDB database with Mongoose
- Structured MVC pattern
- Centralized error handling
- CORS enabled for frontend communication


## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **Cors**

---

## 📂 Folder Structure
```bash
backend/
┣ controllers/
┃ ┣ cartController.js
┃ ┗ productController.js
┣ models/
┃ ┣ cartItem.js
┃ ┗ product.js
┣ routes/
┃ ┣ cartRoutes.js
┃ ┗ productRoutes.js
┣ config/
┃ ┗ db.js
┣ screenshots/
┣ server.js
┗ package.json

yaml
Copy code
```
---

## ⚙️ Setup Instructions

1. **Clone repository**
  ```bash
    git clone https://github.com/your-username/vibe-commerce-backend.git
   cd vibe-commerce-backend
```

2. **Install dependencies**
 ```bash
npm install
```

4. **Start development server**
```bash
npm start
```


### 🔗 API Endpoints
🧱 Products
Method	Endpoint	Description
POST	/api/products	Create new product
GET	/api/products	Get all products

### 🛒 Cart
```bash
Method	Endpoint	Description
POST	/api/cart/add	Add item to cart
GET	/api/cart	Get all cart items
DELETE	/api/cart/:id	Remove cart item
POST	/api/checkout	Generate mock receipt
```
### 🧠 Key Learning
This backend showcases RESTful API design, data handling with Mongoose, and full-stack integration with React.
It follows a modular MVC structure for clean, maintainable code.

### 👨‍💻 Author
Rajat Sharma
