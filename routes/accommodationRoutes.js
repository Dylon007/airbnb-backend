const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware"); // NEW: multer upload middleware

const {
  createAccommodation,
  getAccommodations,
  getAccommodationById,
  updateAccommodation,
  deleteAccommodation,
  getHostAccommodations,
} = require("../controllers/accommodationController");

const { protect } = require("../middleware/authMiddleware");

// ==========================
// 🌍 PUBLIC ROUTES
// ==========================

// Get all accommodations
router.get("/", getAccommodations);

// ⚠️ IMPORTANT: Host route MUST come before /:id
router.get("/host", protect, getHostAccommodations);

// Get single accommodation by ID
router.get("/:id", getAccommodationById);

// ==========================
// 🔐 PRIVATE ROUTES (Host)
// ==========================

// Create accommodation with image upload
router.post("/", protect, upload.single("image"), createAccommodation);

// Update accommodation with optional image upload
router.put("/:id", protect, upload.single("image"), updateAccommodation);

// Delete accommodation
router.delete("/:id", protect, deleteAccommodation);

module.exports = router;