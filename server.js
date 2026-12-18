require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true
    },
    roomType: {
      type: String,
      required: [true, "Room type is required"],
      enum: ["Single", "Double", "Deluxe", "Suite"]
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
      min: [0, "Price per night cannot be negative"]
    },
    capacity: {
      type: Number,
      required: [true, "Capacity is required"],
      min: [1, "Capacity must be at least 1"]
    },
    amenities: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ["Available", "Occupied", "Maintenance"],
      default: "Available"
    }
  },
  { timestamps: true }
);

const customerSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"]
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[+()\d\s.-]{7,20}$/, "Enter a valid phone number"]
    },
    address: {
      type: String,
      required: [true, "Customer address is required"],
      trim: true
    },
    idProofType: {
      type: String,
      required: [true, "ID proof type is required"],
      enum: ["Aadhaar", "Passport", "Driving Licence"]
    }
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);
const Customer = mongoose.model("Customer", customerSchema);

app.post("/api/rooms", async (req, res, next) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (error) {
    next(error);
  }
});

app.get("/api/rooms", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.roomType) filter.roomType = req.query.roomType;

    const rooms = await Room.find(filter).sort({ roomNumber: 1 });
    res.json(rooms);
  } catch (error) {
    next(error);
  }
});

app.get("/api/rooms/:id", async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.json(room);
  } catch (error) {
    next(error);
  }
});

app.put("/api/rooms/:id", async (req, res, next) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.json(room);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/rooms/:id", async (req, res, next) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.json({ message: "Room deleted successfully" });
  } catch (error) {
    next(error);
  }
});

app.post("/api/customers", async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
});

app.get("/api/customers", async (req, res, next) => {
  try {
    const customers = await Customer.find().sort({ customerName: 1 });
    res.json(customers);
  } catch (error) {
    next(error);
  }
});

app.get("/api/customers/:id", async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
});

app.put("/api/customers/:id", async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/customers/:id", async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json({ message: "Customer deleted successfully" });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({
      message: error.keyPattern && error.keyPattern.email
        ? "Customer email already exists"
        : "Room number already exists"
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(error.errors).map(item => item.message)
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      message: "Invalid resource ID"
    });
  }

  res.status(500).json({
    message: "Internal server error"
  });
});

async function start() {
  const mongoUri =
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/hotel_booking";

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");

  app.listen(PORT, () => {
    console.log(`Room API running at http://localhost:${PORT}`);
  });
}

start().catch(error => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
