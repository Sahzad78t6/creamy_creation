require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Service = require('./models/Service');

const categories = [
    { name: 'Wedding', description: 'Elegant and tiered masterpieces for your special day.', icon: 'fa-ring' },
    { name: 'Birthday', description: 'Fun and flavorful cakes to celebrate another year.', icon: 'fa-birthday-cake' },
    { name: 'Custom', description: 'Bespoke designs tailored to your unique imagination.', icon: 'fa-palette' },
    { name: 'Signature', description: 'Our time-tested daily favorites and best-sellers.', icon: 'fa-award' },
    { name: 'Party', description: 'Perfect for gatherings and corporate events.', icon: 'fa-users' }
];

const products = [
    {
        name: 'Classic Vanilla Grace',
        description: 'A timeless tiered vanilla bean cake with silk buttercream.',
        detailedDescription: 'Our signature vanilla cake is a labor of love, featuring imported Madagascar vanilla beans and layered with a light, airy Swiss meringue buttercream.',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1522673607200-164883eecd0c?q=80&w=800&auto=format&fit=crop',
        category: 'Wedding',
        rating: 4.9,
        reviewsCount: 24,
        ingredients: ['Vanilla Bean', 'Butter', 'Flour', 'Sugar'],
        isFeatured: true
    },
    {
        name: 'The Royal Red Velvet',
        description: 'Deep crimson cocoa cake with tangy cream cheese frosting.',
        detailedDescription: 'A truly luxurious experience, our red velvet is moist, velvety, and perfectly balanced with a slight hint of cocoa and a rich cream cheese frosting.',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 4.8,
        reviewsCount: 56,
        ingredients: ['Cocoa', 'Buttermilk', 'Cream Cheese', 'Vinegar'],
        isFeatured: true
    },
    {
        name: 'Chocolate Truffle Bliss',
        description: 'Rich dark chocolate layers with decadent ganache.',
        detailedDescription: 'For the ultimate chocolate lover. This cake features 70% dark chocolate ganache between layers of dense, moist chocolate sponge.',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 5.0,
        reviewsCount: 112,
        ingredients: ['Dark Chocolate', 'Heavy Cream', 'Espresso', 'Cocoa Powder'],
        isFeatured: true
    },
    {
        name: 'Mango Summer Delight',
        description: 'Fresh seasonal mangoes with light sponge and cream.',
        detailedDescription: 'A tropical escape in every bite. Made with hand-picked Alphonso mangoes and a light, citrus-infused sponge.',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 4.7,
        reviewsCount: 18,
        ingredients: ['Fresh Mango', 'Whipped Cream', 'Lemon Zest'],
        isFeatured: false
    },
    {
        name: 'Enchanted Forest Berry',
        description: 'Assorted wild berries paired with Mascarpone cream.',
        detailedDescription: 'A whimsical creation featuring fresh raspberries, blueberries, and strawberries layered with rich Mascarpone cream.',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop',
        category: 'Custom',
        rating: 4.8,
        reviewsCount: 12,
        ingredients: ['Mixed Berries', 'Mascarpone', 'Honey'],
        isFeatured: false
    },
    {
        name: 'Galaxy Mirror Glaze',
        description: 'A stunning sci-fi inspired mousse cake with a mirror finish.',
        detailedDescription: 'A show-stopping dessert with a perfectly smooth, colorful mirror glaze over a white chocolate mousse and berry center.',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop',
        category: 'Custom',
        rating: 4.9,
        reviewsCount: 9,
        ingredients: ['White Chocolate', 'Gelatin', 'Food Coloring', 'Berry Purée'],
        isFeatured: true
    },
    {
        name: 'Salted Caramel Crunch',
        description: 'Sweet and savory caramel with crushed praline.',
        detailedDescription: 'Our best-seller for those who love contrast. Salted caramel sauce meets crunchy hazelnut praline and moist caramel sponge.',
        price: 1600,
        image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 4.9,
        reviewsCount: 84,
        ingredients: ['Sea Salt', 'Hazelnuts', 'Brown Sugar', 'Butter'],
        isFeatured: true
    },
    {
        name: 'Midnight Mocha Dream',
        description: 'Coffee-infused layers with a hint of cinnamon.',
        detailedDescription: 'A sophisticated choice with robust coffee flavor, layered with mocha cream and a dash of warming cinnamon.',
        price: 1400,
        image: 'https://images.unsplash.com/photo-1464195110310-573cd54665c5?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 4.6,
        reviewsCount: 31,
        ingredients: ['Espresso', 'Cinnamon', 'Dark Cocoa'],
        isFeatured: false
    },
    {
        name: 'Rainbow Funfetti Blast',
        description: 'Colorful sprinkle-filled cake with vanilla frosting.',
        detailedDescription: 'The perfect celebration cake! Bursting with colorful sprinkles and topped with a nostalgic vanilla buttercream.',
        price: 1300,
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop',
        category: 'Birthday',
        rating: 4.8,
        reviewsCount: 75,
        ingredients: ['Sprinkles', 'Vanilla Extract', 'Cream'],
        isFeatured: false
    },
    {
        name: 'Golden Rose Wedding',
        description: 'A grand four-tier cake with hand-crafted sugar flowers.',
        detailedDescription: 'An architectural marvel featuring delicate sugar roses and gold leaf accents. Customizable to your wedding theme.',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1535254973040-607b474cb80d?q=80&w=800&auto=format&fit=crop',
        category: 'Wedding',
        rating: 5.0,
        reviewsCount: 5,
        ingredients: ['Sugar Paste', 'Edible Gold Leaf', 'White Chocolate'],
        isFeatured: true
    },
    {
        name: 'Pistachio Rose Petal',
        description: 'Nutty pistachio sponge with floral rosewater notes.',
        detailedDescription: 'A unique and fragrant cake inspired by Middle Eastern flavors, topped with crushed pistachios and dried rose petals.',
        price: 2400,
        image: 'https://images.unsplash.com/photo-1557925923-33b27f891f88?q=80&w=800&auto=format&fit=crop',
        category: 'Signature',
        rating: 4.5,
        reviewsCount: 14,
        ingredients: ['Pistachios', 'Rosewater', 'Saffron'],
        isFeatured: false
    },
    {
        name: 'Oreo Overload',
        description: 'Cookies and cream cake with whole Oreos on top.',
        detailedDescription: 'A crowd favorite made with real Oreo chunks in the sponge and a cookies-and-cream whipped frosting.',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop',
        category: 'Party',
        rating: 4.7,
        reviewsCount: 42,
        ingredients: ['Oreo Cookies', 'Cream', 'Chocolate Chip'],
        isFeatured: false
    }
];

const services = [
    {
        name: 'Wedding Consultation',
        description: '1-on-1 session to design your dream wedding cake.',
        detailedDescription: 'Meet our lead baker to discuss flavors, designs, and themes. Includes a tasting palette of our top 5 wedding flavors.',
        basePrice: 500,
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop',
        features: ['1 Hour Session', 'Tasting Box Included', 'Sketch Design'],
        isPopular: true
    },
    {
        name: 'Event Dessert Catering',
        description: 'Full-service dessert tables for parties and corporate events.',
        detailedDescription: 'We handle everything from setup to serving. Includes a mix of mini-cakes, tarts, and signature sweets tailored to your guest count.',
        basePrice: 5000,
        image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop',
        features: ['Professional Setup', 'Server on-site', 'Custom Platter Themes'],
        isPopular: true
    },
    {
        name: 'Custom Cake Workshop',
        description: 'Learn the secrets of artisanal baking in our masterclass.',
        detailedDescription: 'Join our weekend workshops to learn frosting techniques, sugar flower crafting, and sponge secret ratios.',
        basePrice: 1500,
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
        features: ['3 Hour Masterclass', 'Take-home Cake', 'Certificate Provided'],
        isPopular: false
    }
];

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log('MongoDB connected for modern seeding...');
        await Product.deleteMany();
        await Category.deleteMany();
        await Service.deleteMany();
        
        await Category.insertMany(categories);
        console.log('Categories seeded.');
        
        await Product.insertMany(products);
        console.log('Products seeded.');

        await Service.insertMany(services);
        console.log('Services seeded.');
        
        console.log('Multi-model database seeded successfully!');
        process.exit();
    })
    .catch(err => {
        console.error('Seeding error:', err);
        process.exit(1);
    });
