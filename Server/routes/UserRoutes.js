import express from "express";
import { registerUser, loginUser, forgotPassword, changePassword, getUserProfile, updateProfile } from "../controller/UserController.js";

const router = express.Router();

// routes
router.post("/register", registerUser); // POST /api/users/register
router.post("/login", loginUser); // POST /api/users/login
router.post("/forgot-password",forgotPassword );
router.post("/change-password",changePassword);


//getprofile
router.get('/profile',getUserProfile);
router.put('/profile',updateProfile);
export default router;