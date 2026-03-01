const express = require("express");
const router = express.Router();

const {
  createReservation,
  getMyReservations,
  getHostReservations,
  deleteReservation,
} = require("../controllers/reservationController");

const { protect } = require("../middleware/authMiddleware");

// Create a reservation (logged-in users)
router.post("/", protect, createReservation);

// Get logged-in user's reservations
router.get("/my", protect, getMyReservations);

// Get reservations for logged-in host
router.get("/host", protect, getHostReservations);

// Delete a reservation by ID
router.delete("/:id", protect, deleteReservation);

module.exports = router;
