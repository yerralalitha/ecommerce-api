# E-commerce Orders & Analytics API

## Tech Stack
- Node.js
- Express.js
- JSON File DB
- JavaScript Higher Order Functions

## How to Run
1. Clone repository
2. Install dependencies
   npm install
3. Start server
   node server.js

## API Endpoints

### Orders
- POST /orders
- GET /orders
- DELETE /orders/:orderId
- PATCH /orders/change-status/:orderId

### Analytics
- GET /analytics/allorders
- GET /analytics/cancelled-orders
- GET /analytics/shipped
- GET /analytics/total-revenue/:productId
- GET /analytics/alltotalrevenue

## Notes
- No external database used
- Analytics uses map, filter, reduce only
- Soft delete implemented for order cancellation