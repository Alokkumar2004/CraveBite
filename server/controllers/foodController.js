// server/controllers/foodController.js
const Food = require('../models/Food');
const axios = require('axios');

const getFoods = async (req, res, next) => {
  try {
    const { category, search } = req.query;

    if (!category || category === 'All') {
      let url = 'https://dummyjson.com/recipes?limit=150';
      if (search) {
        url = `https://dummyjson.com/recipes/search?q=${search}`;
      }
      const response = await axios.get(url);
      const formattedFoods = response.data.recipes.map(recipe => ({
        _id: recipe.id.toString(),
        name: recipe.name,
        category: (recipe.tags && recipe.tags[0]) || 'general',
        price: Math.floor(recipe.rating * 50),
        image: recipe.image,
        rating: recipe.rating,
        prepTimeMinutes: recipe.prepTimeMinutes + recipe.cookTimeMinutes,
        description: recipe.instructions ? recipe.instructions.join(' ') : ''
      }));

      let localQuery = {};
      if (search) {
        localQuery.name = { $regex: search,$options: 'i' };
      }
      const localFoods = await Food.find(localQuery);

      return res.json({ success: true, foods: [...localFoods, ...formattedFoods] });
    }

    let query = { category: category.toLowerCase() };
    if (search) {
      query.name = { $regex: search,$options: 'i' };
    }

    const foods = await Food.find(query);
    res.json({ success: true, foods });
  } catch (error) {
    next(error);
  }
};

// Fixed function: Uses Regex to safely verify the ID before querying MongoDB
const getFoodById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // 1. Strict Regex check: Is it a valid 24-character MongoDB ObjectId?
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);

    if (isMongoId) {
      const food = await Food.findById(id);
      if (food) return res.json({ success: true, food });
    }

    // 2. If it is NOT a Mongo ID (e.g., '48'), fetch directly from DummyJSON
    try {
      const response = await axios.get(`https://dummyjson.com/recipes/${id}`);
      const recipe = response.data;
      
      const formattedFood = {
        _id: recipe.id.toString(),
        name: recipe.name,
        category: (recipe.tags && recipe.tags[0]) || 'general',
        price: Math.floor(recipe.rating * 50),
        image: recipe.image,
        rating: recipe.rating,
        prepTimeMinutes: recipe.prepTimeMinutes + recipe.cookTimeMinutes,
        description: recipe.instructions ? recipe.instructions.join(' ') : ''
      };
      
      return res.json({ success: true, food: formattedFood });
    } catch (apiError) {
      return res.status(404).json({ success: false, message: 'Food item not found in API' });
    }

  } catch (error) {
    console.error('Error fetching food by ID:', error);
    next(error);
  }
};

const addFood = async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ success: true, food });
  } catch (error) {
    next(error);
  }
};

const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, message: 'Food item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFoods, getFoodById, addFood, deleteFood };