const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Contact = require('../models/Contact');
const Review = require('../models/Review');
const Category = require('../models/Category');
const Service = require('../models/Service');

// --- Products ---

// GET all products with optional filters (category, featured)
router.get('/products', async (req, res) => {
    try {
        const { category, featured } = req.query;
        let query = {};
        
        if (category && category !== 'All') query.category = category;
        if (featured) query.isFeatured = featured === 'true';

        const products = await Product.find(query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET products by category (shorthand)
router.get('/products/category/:categoryName', async (req, res) => {
    try {
        const products = await Product.find({ category: req.params.categoryName });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single product by ID
router.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- Services ---

// GET all services
router.get('/services', async (req, res) => {
    try {
        const services = await Service.find();
        res.json(services);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single service by ID
router.get('/services/:id', async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) return res.status(404).json({ message: 'Service not found' });
        res.json(service);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- Categories ---

// GET all categories
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- Reviews ---

// GET reviews for a product
router.get('/reviews/:productId', async (req, res) => {
    try {
        const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new review
router.post('/reviews', async (req, res) => {
    const review = new Review({
        customerName: req.body.customerName,
        rating: req.body.rating,
        comment: req.body.comment,
        productId: req.body.productId
    });

    try {
        const newReview = await review.save();
        
        // Update product rating and reviews count (simplistic calculation)
        const product = await Product.findById(req.body.productId);
        if (product) {
            const reviews = await Review.find({ productId: product._id });
            const avgRating = reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length;
            product.rating = avgRating.toFixed(1);
            product.reviewsCount = reviews.length;
            await product.save();
        }

        res.status(201).json(newReview);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// --- Contact ---

// POST a contact form
router.post('/contact', async (req, res) => {
    const contact = new Contact({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        message: req.body.message
    });

    try {
        const newContact = await contact.save();
        res.status(201).json(newContact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
