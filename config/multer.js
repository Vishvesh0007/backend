const multer = require("multer");
const path = require("path");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

let storage;

// If the user has configured Cloudinary in their .env, use it!
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: "wastezero",
      allowed_formats: ["jpg", "jpeg", "png", "webp"]
    },
  });
  console.log("☁️  Configured Cloudinary for image uploads.");
} else {
  // Fallback to local disk storage if Cloudinary isn't configured
  storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname));
    },
  });
  console.log("📁 Cloudinary not configured. Falling back to local disk storage.");
}

const upload = multer({ storage });

module.exports = upload;