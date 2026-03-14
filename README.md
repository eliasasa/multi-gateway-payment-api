# Multi-Gateway Payment API

A RESTful API for processing payments with support for multiple payment gateways.

This project was developed as a technical challenge to demonstrate backend architecture, clean code organization, and integration with payment services.

The API allows creating payments, listing transactions, and automatically switching between different gateways if one fails.

---

# Technologies

* Node.js
* TypeScript
* Express
* Zod (data validation)
* Axios (HTTP requests)
* Helmet (security)
* Cors

---

# Project Architecture

The project follows a simple layered architecture to keep responsibilities well organized.

```

├── src
│   ┣ config
│   ┃ ┗ env.ts
│   ┣ controllers
│   ┃ ┗ payment.controller.ts
│   ┣ factories
│   ┃ ┗ payment-gateway.factory.ts
│   ┣ gateways
│   ┃ ┣ payment-gateway.interface.ts
│   ┃ ┣ paypal.gateway.ts
│   ┃ ┗ stripe.gateway.ts
│   ┣ middlewares
│   ┃ ┣ error-handler.middleware.ts
│   ┃ ┗ validate-payment.middleware.ts
│   ┣ routes
│   ┃ ┗ payment.routes.ts
│   ┣ services
│   ┃ ┗ payment.service.ts
│   ┣ types
│   ┃ ┗ payment.types.ts
│   ┣ utils
│   ┃ ┗ payment-store.ts
│   ┣ validators
│   ┃ ┗ payment.validator.ts
│   ┣ app.ts
│   ┗ server.ts
│
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md

```

## Responsibilities

### Controllers

* Handle HTTP requests
* Call the service layer
* Return API responses

### Services

* Contain business logic
* Process payments
* Manage gateway fallback logic

### Gateways

* Implement integrations with payment providers
* Each gateway follows the same interface

### Factory

* Responsible for creating gateway instances

### Middlewares

* Validate requests before reaching controllers

### Validators

* Data validation using Zod schemas

### Utils

* Simple in-memory storage for transactions

---

# Multi-Gateway Strategy

The API supports multiple payment gateways.

Payment flow:

1. The API receives the request
2. The service attempts to process the payment using the first gateway
3. If it fails, the service tries the next gateway
4. The first successful payment response is returned

This strategy provides fault tolerance between payment providers.

---

# Installation

Clone the repository:

```bash
git clone https://github.com/eliasasa/multi-gateway-payment-api.git
```

Navigate to the project directory:

```bash
cd multi-gateway-payment-api
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root of the project with the following variables:

```env
# Application
PORT=3000

# Payment Gateway 1
GATEWAY1_URL=http://localhost:3001
GATEWAY1_EMAIL=dev@betalent.tech
GATEWAY1_TOKEN=FEC9BB078BF338F464F96B48089EB498

# Payment Gateway 2
GATEWAY2_URL=http://localhost:3002
GATEWAY2_TOKEN=tk_f2198cc671b5289fa856
GATEWAY2_SECRET=3d15e8ed6131446ea7e3456728b1211f
```

These variables configure the API port and authentication credentials for the mock payment gateways used during development.

---

# Running the Mock Gateways

This project uses simulated payment gateways for testing.

Run the following command:

```bash
docker run -p 3001:3001 -p 3002:3002 -e REMOVE_AUTH='true' matheusprotzen/gateways-mock
```

---

# Running the Application

Development mode:

```bash
npm run dev
```

The API will be available at:

```
http://localhost:3000
```

---

# Endpoints

## Create Payment

POST `/payments`

Example request:

```json
{
  "amount": 1000,
  "currency": "BRL",
  "name": "João Silva",
  "email": "joao@example.com",
  "cardNumber": "4111111111111111",
  "cvv": "123"
}
```

Example response:

```json
{
  "id": "158fb489-05fa-424b-b60d-1a615bbd6127",
  "amount": 1000,
  "currency": "BRL",
  "status": "approved",
  "gateway": "gateway1"
}
```

---

## List Transactions

GET `/payments`

Example response:

```json
[
  {
    "id": "158fb489-05fa-424b-b60d-1a615bbd6127",
    "amount": 1000,
    "currency": "BRL",
    "status": "approved",
    "gateway": "gateway1"
  }
]
```

---

## Get Transaction by ID

GET `/payments/:id`

Example:

```
GET /payments/158fb489-05fa-424b-b60d-1a615bbd6127
```

---

# Validation

Requests are validated using **Zod**, ensuring that:

* `amount` is numeric
* `currency` is valid
* required card data is present

Invalid requests return a `400` error.

---

# Future Improvements

Possible improvements that could be implemented:

* Database persistence (PostgreSQL or MySQL)
* User authentication
* Structured logging
* Automated tests
* Dockerization of the API

---

# Author

Developed as part of a technical challenge for a **Junior Backend Developer** position.
