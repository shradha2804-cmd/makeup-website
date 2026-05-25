import express from "express";
import {
  sendMessage,
  getMessages,
  deleteMessage
} from "../controller/messageController.js";

const router = express.Router();

router.post("/", sendMessage);       // guest send
router.get("/", getMessages);        // admin view
router.delete("/:id", deleteMessage); // admin delete

export default router;