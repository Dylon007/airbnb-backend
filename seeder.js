const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Accommodation = require("./models/Accommodation");

// Load env
dotenv.config();

// Host ID
const hostId = "69973febbf2fe098ebf5a272";

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for seeding"))
  .catch((err) => console.error(err));

const accommodations = [
  {
    title: "Luxury Apartment in Cape Town",
    location: "Cape Town",
    price: 1200,
    type: "Entire apartment",
    wifi: true,
    guests: 4,
    bedrooms: 2,
    parking: true,
    reviews: 4.5,
    reviewCount: 120,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    description:
      "A modern luxury apartment in the heart of Cape Town, steps away from restaurants and scenic spots. Perfect for families or small groups looking for comfort and style.",
    createdBy: hostId
  },
  {
    title: "Cozy Private Room in Johannesburg",
    location: "Johannesburg",
    price: 650,
    type: "Private room",
    wifi: true,
    guests: 2,
    bedrooms: 1,
    parking: false,
    reviews: 4.0,
    reviewCount: 75,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    description:
      "A cozy private room ideal for solo travelers or couples, located close to city attractions and transport links.",
    createdBy: hostId
  },
  {
    title: "Seaside House in Durban",
    location: "Durban",
    price: 1500,
    type: "Entire house",
    wifi: true,
    guests: 6,
    bedrooms: 3,
    parking: true,
    reviews: 4.7,
    reviewCount: 90,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    description:
      "Spacious seaside house with stunning ocean views. Perfect for a family vacation or group getaway.",
    createdBy: hostId
  },
  {
    title: "Modern Loft in Pretoria",
    location: "Pretoria",
    price: 900,
    type: "Entire apartment",
    wifi: true,
    guests: 3,
    bedrooms: 2,
    parking: true,
    reviews: 4.2,
    reviewCount: 60,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/727372488.jpg?k=ad85bc42eb1534266384dffef2c641028f5710c8f68bb5babad5d4ff588481d2&o=",
    description:
      "A stylish modern loft in Pretoria with all the amenities you need for a comfortable stay.",
    createdBy: hostId
  },
  {
    title: "Charming Cottage in Stellenbosch",
    location: "Stellenbosch",
    price: 1100,
    type: "Entire house",
    wifi: true,
    guests: 4,
    bedrooms: 2,
    parking: true,
    reviews: 4.6,
    reviewCount: 50,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    description:
      "Charming cottage in the wine country of Stellenbosch. Perfect for romantic getaways or relaxing weekends.",
    createdBy: hostId
  }
];

const seedDB = async () => {
  try {
    await Accommodation.deleteMany();
    console.log("Old accommodations cleared");

    await Accommodation.insertMany(accommodations);
    console.log("Accommodations seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();