import express from "express";
import {
  getPackages,
  addPackage,
  updatePackage,
  deletePackage
} from "../controller/packageController.js";

import multer from "multer";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.get("/", getPackages);
router.post("/add", upload.array("images", 5), addPackage); // ✅ CHANGED
router.put("/:id", upload.array("images", 5), updatePackage); // ✅ CHANGED
router.delete("/:id", deletePackage);

export default router;