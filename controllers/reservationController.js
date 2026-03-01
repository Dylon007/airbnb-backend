const Reservation = require("../models/Reservation");
const Accommodation = require("../models/Accommodation");

// @desc    Create reservation
// @route   POST /api/reservations
// @access  Private
const createReservation = async (req, res) => {
  try {
    const { accommodation, checkInDate, checkOutDate, totalPrice } = req.body;

    if (!accommodation || !checkInDate || !checkOutDate || !totalPrice) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const reservation = await Reservation.create({
      user: req.user._id,
      accommodation,
      checkInDate,
      checkOutDate,
      totalPrice,
    });

    // Populate the accommodation info
    const populatedReservation = await reservation.populate(
      "accommodation",
      "title price location createdBy"
    );

    res.status(201).json(populatedReservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's reservations
// @route   GET /api/reservations/my
// @access  Private
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      user: req.user._id, // assuming Reservation has `user` field for guest
    }).populate("accommodation");

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reservations for logged-in host
// @route   GET /api/reservations/host
// @access  Private
const getHostReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("accommodation")
      .populate("user", "username email"); // guest info

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete reservation by ID
// @route   DELETE /api/reservations/:id
// @access  Private
const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate("accommodation");

    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    const isGuest =
      reservation.user.toString() === req.user._id.toString();

    const isHost =
      reservation.accommodation &&
      reservation.accommodation.createdBy.toString() === req.user._id.toString();

    if (!isGuest && !isHost) {
      return res.status(403).json({ message: "Not authorized to delete this reservation" });
    }

    await reservation.deleteOne();

    res.json({ message: "Reservation removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  getHostReservations,
  deleteReservation,
};