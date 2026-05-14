# 🚗 CampusPool – Campus Carpooling System

> ICA-03 | Web Services and Technology (IT2234) | 2nd Year IT

---

## 📌 Problem Description

Students travel to university individually every day, leading to:
- High fuel and transport costs
- Traffic congestion around campus
- Increased carbon emissions
- Missed opportunity for community building

## 💡 Proposed Solution

**CampusPool** is a web-based carpooling platform that connects student drivers with passengers travelling the same route. Drivers post available rides; passengers browse and book seats — reducing cost and environmental impact for everyone.

---

## ✨ Features

- 👤 **User Registration** — Register as a driver (with vehicle info) or passenger
- 🚗 **Post a Ride** — Drivers publish origin, destination, date, time, seats & price
- 🔍 **Search Rides** — Filter rides by origin, destination, and date
- 📋 **Book a Ride** — Passengers book seats; seat count auto-updates
- ✏️ **Full CRUD** — Create, Read, Update, Delete for Users, Rides, and Bookings
- ⚠️ **Validation & Error Handling** — Input validation + meaningful error messages
- 🎨 **React Frontend** — Clean, dark-themed UI connected to the backend API

---

## 🛠 Technologies Used

| Layer      | Technology              |
|------------|-------------------------|
| Backend    | Node.js, Express.js     |
| Database   | MongoDB, Mongoose       |
| Frontend   | React.js, React Router  |
| API Client | Axios                   |
| Testing    | Postman                 |
| Version Control | GitHub            |

---

## 📁 Project Structure

```
campus-carpooling/
├── backend/
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── rideController.js
│   │   └── bookingController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Ride.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── rideRoutes.js
│   │   └── bookingRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/index.js
│   │   ├── components/Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── RidesPage.jsx
│   │   │   ├── UsersPage.jsx
│   │   │   └── BookingsPage.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── CampusCarpool_Postman_Collection.json
└── README.md
```

---

## 🔌 API Endpoints

### Users `/api/users`
| Method | Endpoint         | Description          |
|--------|-----------------|----------------------|
| POST   | `/api/users`    | Register a new user  |
| GET    | `/api/users`    | Get all users        |
| GET    | `/api/users/:id`| Get user by ID       |
| PUT    | `/api/users/:id`| Update user          |
| DELETE | `/api/users/:id`| Delete user          |

**POST /api/users – Example Body:**
```json
{
  "name": "Kamal Perera",
  "email": "kamal@student.ac.lk",
  "phone": "0771234567",
  "role": "driver",
  "vehicleDetails": {
    "model": "Toyota Axio",
    "plateNumber": "CAB-1234",
    "seats": 4
  }
}
```

### Rides `/api/rides`
| Method | Endpoint          | Description                          |
|--------|------------------|--------------------------------------|
| POST   | `/api/rides`     | Post a new ride                      |
| GET    | `/api/rides`     | Get all rides (supports query filters)|
| GET    | `/api/rides/:id` | Get ride by ID                       |
| PUT    | `/api/rides/:id` | Update ride                          |
| DELETE | `/api/rides/:id` | Delete ride                          |

**Query Filters:** `?status=active`, `?origin=Nugegoda`, `?destination=NSBM`, `?date=2025-06-20`

**POST /api/rides – Example Body:**
```json
{
  "driver": "<USER_ID>",
  "origin": "Nugegoda",
  "destination": "NSBM Green University",
  "date": "2025-06-20",
  "time": "07:30",
  "availableSeats": 3,
  "pricePerSeat": 150,
  "notes": "Meet at Nugegoda junction"
}
```

### Bookings `/api/bookings`
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | `/api/bookings`       | Book a ride          |
| GET    | `/api/bookings`       | Get all bookings     |
| GET    | `/api/bookings/:id`   | Get booking by ID    |
| PUT    | `/api/bookings/:id`   | Update booking status|
| DELETE | `/api/bookings/:id`   | Cancel booking       |

**POST /api/bookings – Example Body:**
```json
{
  "ride": "<RIDE_ID>",
  "passenger": "<USER_ID>",
  "seatsBooked": 1
}
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or MongoDB Atlas URI)
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/campus-carpooling.git
cd campus-carpooling
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus_carpooling
```

Start the backend:
```bash
npm run dev
```
Backend runs at: `http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```
Frontend runs at: `http://localhost:3000`

---

## 🧪 Testing with Postman

1. Open Postman
2. Click **Import** → select `CampusCarpool_Postman_Collection.json`
3. Set the `BASE_URL` variable to `http://localhost:5000/api`
4. Run requests in order: **Users → Rides → Bookings**
5. Copy returned `_id` values into `USER_ID`, `RIDE_ID`, `BOOKING_ID` variables

---

## 👨‍💻 Author

- **Name:** [Your Name]
- **Index No:** [Your Index Number]
- **Module:** Web Services and Technology (IT2234)
- **Year:** 2nd Year IT
