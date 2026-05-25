import express from "express";
import { getImages, addImage, deleteImage } from "../controller/galleryController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// GET
router.get("/", getImages);

// ADD (WITH IMAGE UPLOAD)
router.post("/add", upload.single("image"), addImage);

// DELETE
router.delete("/:id", deleteImage);

export default router;