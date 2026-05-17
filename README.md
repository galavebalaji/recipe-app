# 🍳 RecipeShare - Recipe Sharing Web App

A modern, responsive recipe-sharing web application built with Node.js and Express.

## Features

✨ **Modern & Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
🔍 **Search Functionality** - Find recipes by name, description, or tags  
➕ **Add Recipes** - Share your favorite recipes with an easy-to-use form  
🎨 **Beautiful UI** - Gradient backgrounds, smooth animations, and intuitive navigation  
💾 **Persistent Storage** - Recipes are saved in a JSON file  
📱 **Mobile-First** - Optimized for all screen sizes  

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: JSON (recipes.json)
- **Styling**: Custom CSS with CSS Variables

## Project Structure

```
recipe-app/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML page
│   ├── css/
│   │   └── style.css      # Responsive styling
│   └── js/
│       └── script.js      # Client-side logic
├── data/
│   └── recipes.json       # Recipe storage
├── server.js              # Express server
├── package.json           # Dependencies
└── README.md             # This file
```

## Installation

1. **Navigate to the project directory**:
   ```bash
   cd recipe-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recipes` | Get all recipes |
| GET | `/api/recipes/:id` | Get a specific recipe |
| POST | `/api/recipes` | Add a new recipe |
| PUT | `/api/recipes/:id` | Update a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| GET | `/api/search?q=query` | Search recipes |

## Usage

### Browse Recipes
- Click "Browse Recipes" to view all recipes in a grid layout
- Each recipe card shows the title, description, cooking time, servings, and difficulty level
- Click "View Recipe" to see detailed ingredients and instructions

### Add a Recipe
1. Click "Add Recipe" tab
2. Fill in the recipe details:
   - Title (required)
   - Description (optional)
   - Cook time and servings (required)
   - Difficulty level
   - Ingredients (one per line)
   - Instructions (one per line)
   - Tags (comma-separated)
3. Click "Save Recipe"

### Search Recipes
- Use the search box to find recipes by name, description, or tags
- Results update in real-time as you type

## Customization

### Change Colors
Edit the CSS variables in [style.css](public/css/style.css):
```css
:root {
  --primary-color: #ff6b6b;      /* Main brand color */
  --secondary-color: #4ecdc4;    /* Accent color */
  --text-dark: #2c3e50;          /* Dark text */
  --bg-light: #f8f9fa;           /* Light background */
  /* ... more variables ... */
}
```

### Add More Sample Recipes
Edit [recipes.json](data/recipes.json) to add more recipes. Each recipe should have:
```json
{
  "id": 1,
  "title": "Recipe Name",
  "description": "Brief description",
  "cookTime": 30,
  "servings": 4,
  "difficulty": "Easy|Medium|Hard",
  "ingredients": ["ingredient 1", "ingredient 2"],
  "instructions": ["step 1", "step 2"],
  "tags": ["tag1", "tag2"],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## Responsive Design

The app is fully responsive with breakpoints at:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- User authentication
- Recipe ratings and reviews
- Meal planning feature
- Shopping list generator
- Image upload for recipes
- Database integration (MongoDB/PostgreSQL)
- Dark mode
- Recipe categories/filters
- User profiles

## License

MIT

## Author

Created with ❤️ for recipe lovers

---

**Enjoy sharing your favorite recipes!** 🍽️
