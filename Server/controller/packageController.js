import Package from "../models/Package.js";

// GET ALL
export const getPackages = async (req, res) => {
  try {
    const data = await Package.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching packages" });
  }
};

// ADD PACKAGE
export const addPackage = async (req, res) => {
  try {
    const { title, price, duration, features, offer } = req.body;

    const newPackage = new Package({
      title,
      price,
      duration,
      offer,
      features: features ? features.split(",") : [],
      images: req.files ? req.files.map(file => file.filename) : [] // ✅ CHANGED
    });

    await newPackage.save();
    res.json(newPackage);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PACKAGE
export const updatePackage = async (req, res) => {
  try {
    const { title, price, duration, features, offer } = req.body;

    const updatedData = {
      title,
      price,
      duration,
      offer,
      features: features ? features.split(",") : []
    };

    if (req.files && req.files.length > 0) {
      updatedData.images = req.files.map(file => file.filename); // ✅ CHANGED
    }

    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting package" });
  }
};