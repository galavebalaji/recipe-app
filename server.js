const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// Path to recipes data file
const recipesFile = path.join(__dirname, 'data', 'recipes.json');

// Helper function to read recipes
function readRecipes() {
  try {
    const data = fs.readFileSync(recipesFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper function to write recipes
function writeRecipes(recipes) {
  fs.writeFileSync(recipesFile, JSON.stringify(recipes, null, 2), 'utf8');
}

// Routes

// Get all recipes
app.get('/api/recipes', (req, res) => {
  const recipes = readRecipes();
  res.json(recipes);
});

// Get single recipe by ID
app.get('/api/recipes/:id', (req, res) => {
  const recipes = readRecipes();
  const recipe = recipes.find(r => r.id === parseInt(req.params.id));
  if (recipe) {
    res.json(recipe);
  } else {
    res.status(404).json({ error: 'Recipe not found' });
  }
});

// Add new recipe
app.post('/api/recipes', (req, res) => {
  const recipes = readRecipes();
  const newRecipe = {
    id: recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  recipes.push(newRecipe);
  writeRecipes(recipes);
  res.status(201).json(newRecipe);
});

// Update recipe
app.put('/api/recipes/:id', (req, res) => {
  const recipes = readRecipes();
  const index = recipes.findIndex(r => r.id === parseInt(req.params.id));
  if (index !== -1) {
    recipes[index] = { ...recipes[index], ...req.body };
    writeRecipes(recipes);
    res.json(recipes[index]);
  } else {
    res.status(404).json({ error: 'Recipe not found' });
  }
});

// Delete recipe
app.delete('/api/recipes/:id', (req, res) => {
  const recipes = readRecipes();
  const index = recipes.findIndex(r => r.id === parseInt(req.params.id));
  if (index !== -1) {
    const deleted = recipes.splice(index, 1);
    writeRecipes(recipes);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ error: 'Recipe not found' });
  }
});

// Search recipes
app.get('/api/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const recipes = readRecipes();
  const results = recipes.filter(r =>
    r.title.toLowerCase().includes(query) ||
    r.description.toLowerCase().includes(query) ||
    (r.tags && r.tags.some(t => t.toLowerCase().includes(query)))
  );
  res.json(results);
});

// Swagger/OpenAPI documentation routes
app.get('/swagger.json', (req, res) => {
  const swaggerFile = path.join(__dirname, 'swagger.json');
  res.sendFile(swaggerFile);
});

app.get('/swagger-ui.html', (req, res) => {
  const swaggerUIFile = path.join(__dirname, 'swagger-ui.html');
  res.sendFile(swaggerUIFile);
});

app.get('/docs', (req, res) => {
  const swaggerUIFile = path.join(__dirname, 'swagger-ui.html');
  res.sendFile(swaggerUIFile);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🍳 Recipe app running at http://localhost:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}/swagger-ui.html`);
  console.log(`📄 OpenAPI spec at http://localhost:${PORT}/swagger.json`);
});
