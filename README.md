#  Product Displaying (Backend Project)

A RESTful API built with **Node.js, Express, and Database (postgres)** for managing products with getting product operations while createProduct & getProductById function added in backend not frontend yet, filtering, pagination, and secure architecture.

---

##  Features

- Create new products 
- Get all products -> (frontend)
- Get single product by ID
- Using Migration
- Pagination support
- Category-based filtering
- Sorting (price.)
- Clean MVC architecture
- Scalable service layer design

---

##  Tech Stack

- Node.js
- Express.js
- Postgres
- Sequelize ORM
- Thunder Client (VSCode Extension for API testing)

---

##  Project Structure

```

project/
│
├── controllers/
│   └── productController.js
│
├── services/
│   └── productService.js
│
├── models/
│   └── productModel.js
│
├── routes/
│   └── productRoutes.js
│
├── config/
│   └── database.js
│
├── app.js
└── server.js


---

##  API Endpoints

###  Product Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/products` | Create a new product |
| GET | `/api/v1/products` | Get all products |
| GET | `/api/v1/products/:id` | Get single product |

---

##  Query Features

You can use query parameters for filtering:

###  Example Requests

```http id="p3"
GET /api/v1/products?page=1&limit=10
GET /api/v1/products?category=electronics
GET /api/v1/products?sort=price
GET /api/v1/products?category=shoes&sort=price&page=2
````

---

##  How It Works

1. Client sends request (Thunder Clinet / Frontend)
2. Routes handle API endpoints
3. Controller processes request
4. Service layer handles business logic
5. Database stores/retrieves data
6. Response sent back to client

---

##  Example Product Object

```json id="p4"
{
  "id": 1,
  "name": "Nike Air Max",
  "price": 120,
  "category": "shoes",
  "imageUrl": "url"
}
```

---


##  Features Explained

###  Pagination

Helps load data in chunks:

```
?page=1&limit=10
```

---

###  Filtering

Filter products by category:

```
?category=electronics
```

---

###  Sorting

Sort by price or name:

```
?sort=price
```

###  Migration

Create Database tables and update them using the migration (it keeps the update about the tables and changes

---

## Screenshots

* Show products (category ="electronics" sort="Ascending")

<img width="1920" height="1206" alt="image" src="https://github.com/user-attachments/assets/3fd1579c-334a-423c-8b40-abe712f83836" />

* Show products (category ="clothing" sort="Dessending")

<img width="1920" height="892" alt="image" src="https://github.com/user-attachments/assets/52762a55-91ce-4280-9c0e-c5ab85b6d47d" />
