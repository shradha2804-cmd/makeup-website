import Message from "../models/Message.js";

// SEND MESSAGE (Guest)
export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newMsg = new Message({ name, email, message });
    await newMsg.save();

    res.json({ message: "Message sent successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

// GET ALL (Admin)
export const getMessages = async (req, res) => {
  try {
    const data = await Message.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE (Admin)
export const deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};