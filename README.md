# Inventory & Billing Management System

A simple backend system for small businesses to manage products, customers, vendors, and basic transactions.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/Srijanhere/notmrp.git
cd notmrp
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/inventory_system
JWT_SECRET=your-secret-key
```

4. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`


## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Request Body**:
```json
{
  "userName": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
  "message": "User registered successfully",
}
```

#### Login User
- **POST** `/api/auth/login`

- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
    "token": "JWT_TOKEN_HERE",
    "email": "raman@gmail.com"
}
```

#### Logout User
- **GET** `/api/auth/logout`
- **Response**:
```json
{
  "message": "Logged out successfully"
}
```

### Products

#### Get All Products
- **GET** `/api/products`
- **Response**:
```json
[
    {
        "_id": "68bd72a1457c7371a402f762",
        "name": "Bed",
        "description": "King size",
        "price": 25000,
        "stock": 20,
        "category": "Furniture",
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "createdAt": "2025-09-07T11:55:13.670Z",
        "updatedAt": "2025-09-07T12:22:18.725Z",
        "__v": 0
    },
    {
        "_id": "68bd727d457c7371a402f760",
        "name": "iphone",
        "description": "Mobile Phone",
        "price": 100000,
        "stock": 50,
        "category": "Electronics",
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "createdAt": "2025-09-07T11:54:37.076Z",
        "updatedAt": "2025-09-07T11:54:37.076Z",
        "__v": 0
    },
]
```

#### Create Product
- **POST** `/api/products`
- **Request Body**:
```json
{
    "name":"Bed", 
    "description":"King size", 
    "price":"25000",
    "stock":"20" , 
    "category":"Furniture"
}
```
- **Response**:
```json
{
    "name": "Bed",
    "description": "King size",
    "price": 25000,
    "stock": 20,
    "category": "Furniture",
    "businessId": "68bd5ddfca703b5e0bd1840b",
    "_id": "68bd72a1457c7371a402f762",
    "createdAt": "2025-09-07T11:55:13.670Z",
    "updatedAt": "2025-09-07T11:55:13.670Z",
    "__v": 0
}
```

#### Update Product
- **PUT** `/api/products/:id`
- **Request Body**:
```json
{
    "price": 110
}
```
- **Response**:
```json
{
    "_id": "68bd645d3ce8a3767b853923",
    "name": "parle g",
    "description": "discuit",
    "price": 110,
    "stock": 12,
    "category": "snack",
    "businessId": "68bd5ddfca703b5e0bd1840b",
    "createdAt": "2025-09-07T10:54:21.812Z",
    "updatedAt": "2025-09-07T10:58:38.846Z",
    "__v": 0
}
```

#### Delete Product
- **DELETE** `/api/products/:id`
- **Response**:
```json
{  
    "message": "Product Deleted Successfully" 
}
```

### Customers & Vendors

#### Get All Contacts
- **GET** `/api/contacts`
- **Response**:
```json
[
    {
        "_id": "68bd6d450918686cd5398a11",
        "name": "srijan",
        "phone": "3232233333",
        "email": "srijan@gmail.com",
        "address": "prashant layout",
        "type": "vendor",
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "createdAt": "2025-09-07T11:32:21.250Z",
        "updatedAt": "2025-09-07T11:32:21.250Z",
        "__v": 0
    },
    {
        "_id": "68bd74b6d976cf9fa123d3b4",
        "name": "suraj",
        "phone": "5645334567",
        "email": "suraj@gmail.com",
        "address": "cdg layout",
        "type": "customer",
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "createdAt": "2025-09-07T12:04:06.037Z",
        "updatedAt": "2025-09-07T12:04:06.037Z",
        "__v": 0
    }
]
```

#### Create Contact
- **POST** `/api/contacts`
- **Request Body**:
```json
{
    "name":"raman", 
    "phone":"5645334567",
    "email":"raman@gmail.com", 
    "address":"hsr layout", 
    "type":"customer"
}
```
- **Response**:
```json
{
    "name": "raman",
    "phone": "5645334567",
    "email": "raman@gmail.com",
    "address": "hsr layout",
    "type": "customer",
    "businessId": "68bd5ddfca703b5e0bd1840b",
    "_id": "68bd886f674590f3bd9ace27",
    "createdAt": "2025-09-07T13:28:15.220Z",
    "updatedAt": "2025-09-07T13:28:15.220Z",
    "__v": 0
}
```

#### Update Contact
- **PUT** `/api/contacts/:id`
- **Request Body**:
```json
{
   "name": "raman singh"
}
```
- **Response**:
```json
{
    "_id": "68bd886f674590f3bd9ace27",
    "name": "raman singh",
    "phone": "5645334567",
    "email": "raman@gmail.com",
    "address": "hsr layout",
    "type": "customer",
    "businessId": "68bd5ddfca703b5e0bd1840b",
    "createdAt": "2025-09-07T13:28:15.220Z",
    "updatedAt": "2025-09-07T13:29:45.637Z",
    "__v": 0
}
```

#### Delete Contact
- **DELETE** `/api/contacts/:id`
- **Response**:
```json
{
    "message": "Contact Deleted Successfully" 
}
```

### Transactions

#### Get All Transactions
- **GET** `/api/transactions`
- **Response**:
```json
[
    {
        "_id": "68bd744cd976cf9fa123d3af",
        "type": "purchase",
        "vendorId": {
            "_id": "68bd6d450918686cd5398a11",
            "name": "srijan",
            "phone": "3232233333",
            "email": "srijan@gmail.com",
            "address": "prashant layout",
            "type": "vendor",
            "businessId": "68bd5ddfca703b5e0bd1840b",
            "createdAt": "2025-09-07T11:32:21.250Z",
            "updatedAt": "2025-09-07T11:32:21.250Z",
            "__v": 0
        },
        "products": [
            {
                "productId": {
                    "_id": "68bd72a1457c7371a402f762",
                    "name": "Bed",
                    "description": "King size",
                    "price": 25000,
                    "stock": 30,
                    "category": "Furniture",
                    "businessId": "68bd5ddfca703b5e0bd1840b",
                    "createdAt": "2025-09-07T11:55:13.670Z",
                    "updatedAt": "2025-09-07T12:02:20.954Z",
                    "__v": 0
                },
                "quantity": 10,
                "price": 25000,
                "_id": "68bd744cd976cf9fa123d3b0"
            }
        ],
        "totalAmount": 250000,
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "date": "2025-09-07T12:02:20.971Z",
        "createdAt": "2025-09-07T12:02:20.973Z",
        "updatedAt": "2025-09-07T12:02:20.973Z",
        "__v": 0
    }
]
```

#### Create Transaction
- **POST** `/api/transactions`
- **Request Body** (for sale):
```json
{
  "type": "sale",
  "customerId": "68bd74b6d976cf9fa123d3b4",
  "products": [
    {
      "productId": "68bd72a1457c7371a402f762",
      "quantity": 2,
      "price": 50000
    }
  ]
}
```
- **Request Body** (for purchase):
```json
{
  "type": "purchase",
  "vendorId": "68bd744cd976cf9fa123d3af",
  "products": [
    {
      "productId": "68bd72a1457c7371a402f762",
      "quantity": 5,
      "price": 45000
    }
  ]
}
```
- **Response**:
```json
{
    "type": "purchase",
    "vendorId": "68bd6d450918686cd5398a11",
    "products": [
        {
            "productId": "68bd72a1457c7371a402f762",
            "quantity": 10,
            "price": 25000,
            "_id": "68bd744cd976cf9fa123d3b0"
        }
    ],
    "totalAmount": 250000,
    "businessId": "68bd5ddfca703b5e0bd1840b",
    "_id": "68bd744cd976cf9fa123d3af",
    "date": "2025-09-07T12:02:20.971Z",
    "createdAt": "2025-09-07T12:02:20.973Z",
    "updatedAt": "2025-09-07T12:02:20.973Z",
    "__v": 0
}
```

### Reports

#### Get Inventory Report
- **GET** `/api/reports/inventory`
- **Response**:
```json
[
    {
        "_id": "68bd67a9e60146b15ed7bc1b",
        "name": "parle g",
        "price": 10,
        "stock": 12,
        "category": "snack"
    },
    {
        "_id": "68bd727d457c7371a402f760",
        "name": "iphone",
        "price": 100000,
        "stock": 50,
        "category": "Electronics"
    },
    {
        "_id": "68bd72a1457c7371a402f762",
        "name": "Bed",
        "price": 25000,
        "stock": 30,
        "category": "Furniture"
    }
]
```

#### Get Transaction Report
- **GET** `/api/reports/transactions`
- **Response**:
```json
[
    {
        "_id": "68bd744cd976cf9fa123d3af",
        "type": "purchase",
        "vendorId": {
            "_id": "68bd6d450918686cd5398a11",
            "name": "srijan",
            "phone": "3232233333",
            "email": "srijan@gmail.com",
            "address": "prashant layout",
            "type": "vendor",
            "businessId": "68bd5ddfca703b5e0bd1840b",
            "createdAt": "2025-09-07T11:32:21.250Z",
            "updatedAt": "2025-09-07T11:32:21.250Z",
            "__v": 0
        },
        "products": [
            {
                "productId": {
                    "_id": "68bd72a1457c7371a402f762",
                    "name": "Bed",
                    "description": "King size",
                    "price": 25000,
                    "stock": 30,
                    "category": "Furniture",
                    "businessId": "68bd5ddfca703b5e0bd1840b",
                    "createdAt": "2025-09-07T11:55:13.670Z",
                    "updatedAt": "2025-09-07T12:02:20.954Z",
                    "__v": 0
                },
                "quantity": 10,
                "price": 25000,
                "_id": "68bd744cd976cf9fa123d3b0"
            }
        ],
        "totalAmount": 250000,
        "businessId": "68bd5ddfca703b5e0bd1840b",
        "date": "2025-09-07T12:02:20.971Z",
        "createdAt": "2025-09-07T12:02:20.973Z",
        "updatedAt": "2025-09-07T12:02:20.973Z",
        "__v": 0
    }
]
```

## Postman Collection
https://srijanchoudhary.postman.co/workspace/chat-app-tut~3cb569b0-2616-4855-9b30-3c1352a0fa6d/collection/44370573-668f3f12-1aa0-4082-aad6-5a559858586f?action=share&creator=44370573

## Author
Created by *Srijan Choudhary*