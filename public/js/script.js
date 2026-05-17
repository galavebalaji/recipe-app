// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');
const recipeForm = document.getElementById('recipe-form');
const searchInput = document.getElementById('search-input');
const recipesGrid = document.getElementById('recipes-grid');
const emptyState = document.getElementById('empty-state');
const modal = document.getElementById('recipe-modal');
const closeBtn = document.querySelector('.close');
const modalBody = document.getElementById('modal-body');

let allRecipes = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadRecipes();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  // Navigation
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Form submission
  recipeForm.addEventListener('submit', handleAddRecipe);

  // Search
  searchInput.addEventListener('input', handleSearch);

  // Modal
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

// Switch Views
function switchView(viewName) {
  // Update active button
  navButtons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  // Update active view
  views.forEach(view => view.classList.remove('active'));
  document.getElementById(`${viewName}-view`).classList.add('active');

  // Reset form if switching to add view
  if (viewName === 'add') {
    recipeForm.reset();
  }
}

// Load Recipes from API
async function loadRecipes() {
  try {
    const response = await fetch('/api/recipes');
    allRecipes = await response.json();
    displayRecipes(allRecipes);
  } catch (error) {
    console.error('Error loading recipes:', error);
    showError('Failed to load recipes');
  }
}

// Display Recipes
function displayRecipes(recipes) {
  recipesGrid.innerHTML = '';

  if (recipes.length === 0) {
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  recipes.forEach(recipe => {
    const card = createRecipeCard(recipe);
    recipesGrid.appendChild(card);
  });
}

// Create Recipe Card
function createRecipeCard(recipe) {
  const card = document.createElement('div');
  card.className = 'recipe-card';

  const emoji = getEmoji(recipe.title);

  card.innerHTML = `
    <div class="recipe-card-image">${emoji}</div>
    <div class="recipe-card-content">
      <h3>${recipe.title}</h3>
      <p>${recipe.description || 'No description provided'}</p>
      <div class="recipe-meta">
        <div class="meta-item">⏱️ ${recipe.cookTime || 'N/A'} min</div>
        <div class="meta-item">👥 ${recipe.servings || 'N/A'}</div>
        <div class="meta-item">📊 ${recipe.difficulty || 'N/A'}</div>
      </div>
      ${recipe.tags ? `
        <div class="recipe-tags">
          ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      ` : ''}
      <div class="recipe-card-actions">
        <button class="btn btn-primary" onclick="viewRecipe(${recipe.id})">View Recipe</button>
        <button class="btn btn-danger" onclick="deleteRecipe(${recipe.id})">Delete</button>
      </div>
    </div>
  `;

  return card;
}

// View Recipe Detail
function viewRecipe(id) {
  const recipe = allRecipes.find(r => r.id === id);
  if (!recipe) return;

  const ingredients = typeof recipe.ingredients === 'string'
    ? recipe.ingredients.split('\n').filter(i => i.trim())
    : recipe.ingredients;

  const instructions = typeof recipe.instructions === 'string'
    ? recipe.instructions.split('\n').filter(i => i.trim())
    : recipe.instructions;

  modalBody.innerHTML = `
    <div class="modal-header">
      <h2>${recipe.title}</h2>
      <p style="color: #7f8c8d;">${recipe.description || ''}</p>
    </div>

    <div class="recipe-meta" style="margin-bottom: 20px;">
      <div class="meta-item">⏱️ <strong>${recipe.cookTime || 'N/A'}</strong> minutes</div>
      <div class="meta-item">👥 <strong>${recipe.servings || 'N/A'}</strong> servings</div>
      <div class="meta-item">📊 <strong>${recipe.difficulty || 'N/A'}</strong> difficulty</div>
    </div>

    ${recipe.tags ? `
      <div class="recipe-tags" style="margin-bottom: 20px;">
        ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
    ` : ''}

    <h3 style="margin-top: 20px; margin-bottom: 15px;">Ingredients</h3>
    <ul class="ingredient-list">
      ${ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
    </ul>

    <h3 style="margin-top: 20px; margin-bottom: 15px;">Instructions</h3>
    <ol class="instruction-list">
      ${instructions.map((instruction, index) => `
        <li><strong>Step ${index + 1}:</strong> ${instruction}</li>
      `).join('')}
    </ol>
  `;

  modal.classList.add('show');
}

// Close Modal
function closeModal() {
  modal.classList.remove('show');
}

// Add Recipe
async function handleAddRecipe(e) {
  e.preventDefault();

  const newRecipe = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    cookTime: parseInt(document.getElementById('cooktime').value),
    servings: parseInt(document.getElementById('servings').value),
    difficulty: document.getElementById('difficulty').value,
    ingredients: document.getElementById('ingredients').value.split('\n').filter(i => i.trim()),
    instructions: document.getElementById('instructions').value.split('\n').filter(i => i.trim()),
    tags: document.getElementById('tags').value.split(',').map(t => t.trim()).filter(t => t)
  };

  try {
    const response = await fetch('/api/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newRecipe)
    });

    if (response.ok) {
      showSuccess('Recipe added successfully!');
      recipeForm.reset();
      loadRecipes();
      switchView('browse');
    } else {
      showError('Failed to add recipe');
    }
  } catch (error) {
    console.error('Error adding recipe:', error);
    showError('Error adding recipe');
  }
}

// Delete Recipe
async function deleteRecipe(id) {
  if (!confirm('Are you sure you want to delete this recipe?')) return;

  try {
    const response = await fetch(`/api/recipes/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      showSuccess('Recipe deleted successfully!');
      loadRecipes();
    } else {
      showError('Failed to delete recipe');
    }
  } catch (error) {
    console.error('Error deleting recipe:', error);
    showError('Error deleting recipe');
  }
}

// Search Recipes
async function handleSearch(e) {
  const query = e.target.value.trim();

  if (!query) {
    displayRecipes(allRecipes);
    return;
  }

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const results = await response.json();
    displayRecipes(results);
  } catch (error) {
    console.error('Error searching:', error);
    showError('Search failed');
  }
}

// Helper: Get Emoji
function getEmoji(title) {
  const emojiMap = {
    'pizza': '🍕',
    'pasta': '🍝',
    'burger': '🍔',
    'soup': '🍲',
    'salad': '🥗',
    'cake': '🍰',
    'cookie': '🍪',
    'bread': '🍞',
    'rice': '🍚',
    'noodle': '🍜',
    'taco': '🌮',
    'chicken': '🍗',
    'fish': '🐟',
    'steak': '🥩',
    'vegetable': '🥦',
    'fruit': '🍎',
    'coffee': '☕',
    'tea': '🍵'
  };

  const titleLower = title.toLowerCase();
  for (const [key, emoji] of Object.entries(emojiMap)) {
    if (titleLower.includes(key)) {
      return emoji;
    }
  }
  return '👨‍🍳';
}

// Show Success Message
function showSuccess(message) {
  alert(message); // In production, use a toast notification library
}

// Show Error Message
function showError(message) {
  alert(`Error: ${message}`); // In production, use a toast notification library
}
