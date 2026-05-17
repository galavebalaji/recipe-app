# 📬 Postman Collection - Recipe App API

This folder contains a complete Postman collection for testing all Recipe App APIs.

## 📦 File Included

- **Recipe-App-API.postman_collection.json** - Complete API collection with all endpoints

## 🚀 How to Import into Postman

### Step 1: Open Postman
- Download and install [Postman](https://www.postman.com/downloads/) if you haven't already
- Launch the application

### Step 2: Import Collection
1. Click **File** → **Import** (or use `Ctrl+O` / `Cmd+O`)
2. Select **Upload Files** tab
3. Choose `Recipe-App-API.postman_collection.json` from this folder
4. Click **Import**

### Step 3: Configure Base URL (Optional)
- The collection uses `{{base_url}}` variable set to `http://localhost:3000` by default
- To change the URL, click the collection name → **Variables** tab
- Modify the `base_url` value

## 📋 API Endpoints Included

### **Recipes (CRUD Operations)**

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/recipes` | Get all recipes |
| **GET** | `/api/recipes/:id` | Get specific recipe by ID |
| **POST** | `/api/recipes` | Create new recipe |
| **PUT** | `/api/recipes/:id` | Update recipe by ID |
| **DELETE** | `/api/recipes/:id` | Delete recipe by ID |

### **Search Operations**

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/search?q=query` | Search recipes by title, description, or tags |

## 🧪 Quick Start Testing

1. **Start the Recipe App**
   ```bash
   npm start
   ```

2. **Test an Endpoint**
   - Open Postman collection
   - Select "Get All Recipes" request
   - Click **Send**
   - View response in the Response panel

3. **Create a Recipe**
   - Select "Create New Recipe" request
   - Pre-filled example body is ready
   - Modify as needed
   - Click **Send**

## 📝 Request Body Examples

### Create/Update Recipe
```json
{
  "title": "Vegetable Stir Fry",
  "description": "Quick and healthy vegetable stir fry",
  "cookTime": 15,
  "servings": 2,
  "difficulty": "Easy",
  "ingredients": [
    "2 cups mixed vegetables",
    "3 cloves garlic",
    "2 tablespoons soy sauce"
  ],
  "instructions": [
    "Heat oil in wok",
    "Add vegetables",
    "Stir fry for 5-7 minutes",
    "Add soy sauce and serve"
  ],
  "tags": ["Vegetarian", "Quick", "Healthy"]
}
```

### Search Query
```
GET /api/search?q=pasta
GET /api/search?q=vegetarian
GET /api/search?q=quick
```

## ✅ Response Examples

### Success Response (200/201)
```json
{
  "id": 1,
  "title": "Classic Spaghetti Carbonara",
  "description": "A traditional Italian pasta dish",
  "cookTime": 20,
  "servings": 4,
  "difficulty": "Easy",
  "ingredients": [...],
  "instructions": [...],
  "tags": ["Italian", "Pasta"],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### Error Response (404)
```json
{
  "error": "Recipe not found"
}
```

## 💡 Tips for Testing

1. **Test Workflow:**
   - Get All Recipes → See existing recipes
   - Create Recipe → Add new recipe
   - Get Recipe by ID → Verify creation
   - Update Recipe → Modify recipe
   - Search Recipes → Find by keyword
   - Delete Recipe → Remove recipe

2. **Use Variables:**
   - Set `{{base_url}}` environment variable for easy switching between servers
   - Use `{{recipe_id}}` for dynamic ID references

3. **Save Responses:**
   - Right-click request → **Add to Example** to save actual responses
   - Useful for documentation and testing

4. **Run Collection:**
   - Click **Runner** in Postman
   - Select this collection
   - Run all tests sequentially

## 🔄 Environment Setup

To add a new environment variable in Postman:

1. Click **Environments** (top-left)
2. Click **+** to create new environment
3. Add variables:
   - `base_url`: `http://localhost:3000`
   - `recipe_id`: `1`

4. Select the environment before running requests

## 📚 Additional Resources

- [Postman Documentation](https://learning.postman.com/)
- [API Design Best Practices](https://swagger.io/resources/articles/best-practices-in-api-design/)
- Recipe App README: See main [README.md](../README.md)

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Could not resolve host" | Ensure app is running: `npm start` on port 3000 |
| "404 Not Found" | Check the recipe ID exists in the database |
| "500 Internal Server" | Check server logs for error details |
| "Invalid JSON" | Verify request body is valid JSON format |

---

**Happy Testing!** 🍳

For API documentation and architecture details, see the main [README.md](../README.md)
