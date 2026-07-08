import Product from '../models/Product.js';

const buildProductQuery = (query) => {
  const mongoQuery = {};

  if (query.keyword && query.keyword.trim() !== '') {
    mongoQuery.$text = { $search: query.keyword };
  }

  if (query.category && query.category.trim() !== '') {
    mongoQuery.category = query.category;
  }

  if (query.brand && query.brand.trim() !== '') {
    const brands = query.brand.split(',').filter(b => b.trim() !== '');
    if (brands.length > 0) {
      mongoQuery.brand = { $in: brands };
    }
  }

  // Price Filters
  if (query.minPrice || query.maxPrice) {
    mongoQuery['pricing.price'] = {};
    if (query.minPrice && !isNaN(Number(query.minPrice))) {
      mongoQuery['pricing.price'].$gte = Number(query.minPrice);
    }
    if (query.maxPrice && !isNaN(Number(query.maxPrice))) {
      mongoQuery['pricing.price'].$lte = Number(query.maxPrice);
    }
  }

  // Specifications
  const specFields = ['frameSize', 'wheelSize', 'brakeType', 'frameMaterial', 'gearDetails'];
  specFields.forEach(field => {
    if (query[field] && query[field].trim() !== '') {
      mongoQuery[`specifications.${field}`] = query[field];
    }
  });

  // Ratings
  if (query.rating && !isNaN(Number(query.rating))) {
    mongoQuery['ratings.average'] = { $gte: Number(query.rating) };
  }

  // Stock
  if (query.inStock === 'true' || query.inStock === true) {
    mongoQuery['inventory.stockCount'] = { $gt: 0 };
  }

  // Deals
  if (query.isDeal === 'true' || query.isDeal === true) {
    mongoQuery['pricing.discount'] = { $gt: 0 };
  }

  return mongoQuery;
};

export const getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 12;
    const page = Number(req.query.page) || 1;

    const query = buildProductQuery(req.query);

    let sortOptions = {};
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price-asc':
          sortOptions = { 'pricing.price': 1 };
          break;
        case 'price-desc':
          sortOptions = { 'pricing.price': -1 };
          break;
        case 'discount':
          sortOptions = { 'pricing.discount': -1 };
          break;
        case 'newest':
          sortOptions = { createdAt: -1 };
          break;
        case 'rating':
          sortOptions = { 'ratings.average': -1 };
          break;
        default:
          sortOptions = { createdAt: -1 };
      }
    } else {
      sortOptions = { createdAt: -1 };
    }

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOptions)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize), count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrendingProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ 'ratings.average': -1 }).limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const alreadyReviewed = product.ratings.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Product already reviewed' });
    }

    // Verify user ordered this product and it was delivered
    const Order = (await import('../models/Order.js')).default;
    const deliveredOrder = await Order.findOne({
      user: req.user._id,
      'orderItems.product': product._id,
      'fulfillment.status': 'Delivered'
    });

    if (!deliveredOrder) {
      return res.status(400).json({ message: 'You can only review products that have been delivered to you' });
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id
    };

    product.ratings.reviews.push(review);
    product.ratings.count = product.ratings.reviews.length;
    product.ratings.average =
      product.ratings.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.ratings.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Review added' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

