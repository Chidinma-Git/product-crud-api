# Product CRUD API

## Project Overview
This project is a RESTful Product CRUD API built with Node.js and Express.js.
It allows users to create, retrieve, update, and delete products using HTTP requests.
The application uses in-memory storage (a JavaScript array) as required by the assignment.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- REST API
- In-memory storage

## Project Structure
```text
product-crud-api/
├── src/
│   ├── controllers/
│   │   └── productController.js
│   ├── routes/
│   │   └── productRoutes.js
│   └── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation
1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate into the project directory:

   ```bash
   cd product-crud-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node src/server.js
   ```

The API runs at:
`http://localhost:3000`

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create a product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Example Product
```json
{
  "name": "Laptop",
  "price": 850000,
  "description": "HP laptop"
}
```

## Validation
The API validates product information:
- Product name is required.
- Product price must be a positive number.
- Product description is required.
- Update requests validate supplied fields.
- Invalid input returns HTTP 400.
- A product that cannot be found returns HTTP 404.

## Storage
Products are stored in a JavaScript array in memory.

Data is temporary and is lost when the server restarts.

## Testing
The API can be tested using curl or Postman.

## Author
Chidinma Florence Amaobi
