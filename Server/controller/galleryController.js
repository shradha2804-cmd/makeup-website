import Gallery from "../models/Gallery.js";

// GET ALL IMAGES
export const getImages = async (req, res) => {
  try {
    const data = await Gallery.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD IMAGE
export const addImage = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { title, category } = req.body;

    const newImage = new Gallery({
      title,
      category,
      image: req.file ? req.file.filename : ""
    });

    await newImage.save();
    res.json(newImage);

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// DELETE IMAGE
export const deleteImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};