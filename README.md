# Hotel Room Booking Management API

Node.js, Express and MongoDB REST API for the hotel booking practical. The project is backend-only and does not use HTML or CSS files.

## Modules

- Module 1: Room Management
- Module 2: Customer Management

### Run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

### MongoDB

Set `MONGO_URI` in a `.env` file, or use the default:

```text
mongodb://127.0.0.1:27017/hotel_booking
```

### REST API

| Method | Endpoint | Function |
|---|---|---|
| POST | `/api/rooms` | Create a room |
| GET | `/api/rooms` | Retrieve all rooms |
| GET | `/api/rooms/:id` | Retrieve a room by ID |
| PUT | `/api/rooms/:id` | Update room details |
| DELETE | `/api/rooms/:id` | Delete a room |
| POST | `/api/customers` | Register a customer |
| GET | `/api/customers` | Retrieve all customers |
| GET | `/api/customers/:id` | Retrieve a customer by ID |
| PUT | `/api/customers/:id` | Update customer details |
| DELETE | `/api/customers/:id` | Delete a customer |

Room fields:

- `roomNumber` - unique room number
- `roomType` - Single, Double, Deluxe or Suite
- `pricePerNight` - non-negative price
- `capacity` - positive whole number
- `amenities` - array of room facilities
- `status` - Available, Occupied or Maintenance

Customer fields:

- `customerName` - customer's full name
- `email` - valid, unique email address
- `phone` - contact number
- `address` - customer's address
- `idProofType` - Aadhaar, Passport or Driving Licence
- `createdAt` - automatically recorded registration date

Customer creation example:

```json
{
  "customerName": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "+91 9876543210",
  "address": "Mumbai, Maharashtra",
  "idProofType": "Aadhaar"
}
```