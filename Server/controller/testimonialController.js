import Testimonial from "../models/Testimonial.js";


// ADD REVIEW (User)
export const addTestimonial = async (req, res) => {

try {

const { name, review, rating, image } = req.body;

const testimonial = new Testimonial({
name,
review,
rating,
image
});

await testimonial.save();

res.json({ success: true, message: "Review added" });

} catch (error) {

res.status(500).json({ error: error.message });

}

};


// GET ALL REVIEWS (Admin)
export const getTestimonials = async (req, res) => {

try {

const testimonials = await Testimonial.find().sort({ createdAt: -1 });

res.json(testimonials);

} catch (error) {

res.status(500).json({ error: error.message });

}

};


// DELETE REVIEW (Admin)
export const deleteTestimonial = async (req, res) => {

try {

await Testimonial.findByIdAndDelete(req.params.id);

res.json({ success: true, message: "Review deleted" });

} catch (error) {

res.status(500).json({ error: error.message });

}

};