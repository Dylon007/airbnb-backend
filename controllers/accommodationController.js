const Accommodation = require("../models/Accommodation");

// @desc    Create new accommodation
// @route   POST /api/accommodations
// @access  Private
const createAccommodation = async (req, res) => {
  try {
    // DEBUG: log user and body
    console.log("REQ.USER:", req.user);   // Who is creating
    console.log("REQ.BODY:", req.body);   // What data is sent

    const {
      title,
      description,
      location,
      price,
      type,
      wifi,
      parking,
      guests,
      bedrooms,
      bathrooms,
      enhancedCleaning,
      selfCheckIn,
      amenities,
      image,
    } = req.body;

    // Required fields check
    if (!title || !description || !location || !price || !image) {
      console.log("Missing required fields!");
      return res.status(400).json({
        message: "Title, description, location, price, and image are required",
      });
    }

    if (!req.user || !req.user._id) {
      console.log("No user info in request!");
      return res.status(401).json({ message: "Not authorized" });
    }

    const accommodation = await Accommodation.create({
      title,
      description,
      location,
      price,
      type: type || "Entire Apartment",
      wifi: wifi || false,
      parking: parking || false,
      guests: guests || 1,
      bedrooms: bedrooms || 1,
      bathrooms: bathrooms || 1,
      enhancedCleaning: enhancedCleaning || false,
      selfCheckIn: selfCheckIn || false,
      amenities: amenities || [],
      image,
      createdBy: req.user._id,
    });

    console.log("Accommodation created:", accommodation._id);

    res.status(201).json(accommodation);
  } catch (error) {
    console.error("CREATE ACCOMMODATION ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all accommodations
// @route   GET /api/accommodations
// @access  Public
const getAccommodations = async (req, res) => {
  try {
    const accommodations = await Accommodation.find();
    res.json(accommodations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get accommodations for logged-in host
// @route   GET /api/accommodations/host
// @access  Private
const getHostAccommodations = async (req, res) => {
  try {
    console.log("REQ.USER:", req.user); // 👈 existing debug

    const accommodations = await Accommodation.find({
      createdBy: req.user._id,
    });

    res.json(accommodations);
  } catch (error) {
    console.error("HOST FETCH ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single accommodation
// @route   GET /api/accommodations/:id
// @access  Public
const getAccommodationById = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);
    if (!accommodation)
      return res.status(404).json({ message: "Accommodation not found" });
    res.json(accommodation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update accommodation
// @route   PUT /api/accommodations/:id
// @access  Private
const updateAccommodation = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);
    if (!accommodation)
      return res.status(404).json({ message: "Accommodation not found" });

    // Only creator can update
    if (accommodation.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Update fields dynamically
    Object.assign(accommodation, req.body);

    const updatedAccommodation = await accommodation.save();
    res.json(updatedAccommodation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete accommodation
// @route   DELETE /api/accommodations/:id
// @access  Private
const deleteAccommodation = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);
    if (!accommodation)
      return res.status(404).json({ message: "Accommodation not found" });

    // Only creator can delete
    if (accommodation.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await accommodation.deleteOne();
    res.json({ message: "Accommodation removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAccommodation,
  getAccommodations,
  getHostAccommodations,
  getAccommodationById,
  updateAccommodation,
  deleteAccommodation,
};