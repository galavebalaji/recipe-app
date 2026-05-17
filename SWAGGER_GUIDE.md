# 📋 API Documentation - Swagger/OpenAPI Guide

## What's Included

### 1. **swagger.json** - OpenAPI 3.0 Specification
Complete API documentation in OpenAPI format with:
- All endpoints documented
- Request/response schemas
- Parameter definitions
- Error responses
- Example data
- Data validation rules

### 2. **swagger-ui.html** - Interactive API Documentation
Browser-based UI for exploring the API:
- Visual endpoint browser
- Try-it-out functionality
- Request/response visualization
- Schema exploration

### 3. **SWAGGER_GUIDE.md** - This Guide
Instructions on how to use Swagger documentation

---

## 🚀 Quick Start

### Option 1: View Swagger UI Online
1. Open the app in your browser: `http://localhost:3000`
2. Navigate to: `/swagger-ui.html`
3. Or visit: `http://localhost:3000/swagger-ui.html`

### Option 2: Use Swagger Editor
1. Go to: https://editor.swagger.io
2. File → Import URL
3. Enter: `http://localhost:3000/swagger.json`

### Option 3: Generate from File
1. Open `swagger.json` in your favorite tool:
   - Visual Studio Code (with OpenAPI extension)
   - Postman (File → Import → From File)
   - Swagger Editor (File → Paste)

---

## 📚 Swagger Documentation Structure

### All Endpoints

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| **GET** | `/api/recipes` | Get all recipes | 200 ✓ |
| **POST** | `/api/recipes` | Create recipe | 201 ✓ |
| **GET** | `/api/recipes/{id}` | Get recipe by ID | 200 ✓ |
| **PUT** | `/api/recipes/{id}` | Update recipe | 200 ✓ |
| **DELETE** | `/api/recipes/{id}` | Delete recipe | 200 ✓ |
| **GET** | `/api/search?q=query` | Search recipes | 200 ✓ |

### Request/Response Schemas

#### Recipe Schema
```json
{
  "id": 1,
  "title": "string (3-100 chars)",
  "description": "string (optional)",
  "cookTime": "integer (1-1440 minutes)",
  "servings": "integer (1-100)",
  "difficulty": "Easy | Medium | Hard",
  "ingredients": ["string[]"],
  "instructions": ["string[]"],
  "tags": ["string[]"],
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

#### Response Format
```json
{
  "success": true,
  "statusCode": 200,
  "message": "string",
  "data": "object or array",
  "timestamp": "ISO 8601 timestamp"
}
```

#### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error description",
  "errors": ["validation error 1", "validation error 2"],
  "timestamp": "ISO 8601 timestamp"
}
```

---

## 🔍 Endpoint Details

### 1. Get All Recipes
```
GET /api/recipes
```
**Response:** Array of all recipes
**Status:** 200 (Success) | 500 (Server Error)

### 2. Create Recipe
```
POST /api/recipes
Content-Type: application/json

{
  "title": "Recipe Name",
  "description": "Description",
  "cookTime": 30,
  "servings": 4,
  "difficulty": "Easy",
  "ingredients": ["ingredient 1", "ingredient 2"],
  "instructions": ["step 1", "step 2"],
  "tags": ["tag1", "tag2"]
}
```
**Response:** Created recipe with auto-generated ID
**Status:** 201 (Created) | 400 (Bad Request) | 409 (Conflict)

### 3. Get Recipe by ID
```
GET /api/recipes/1
```
**Response:** Single recipe object
**Status:** 200 (Success) | 404 (Not Found)

### 4. Update Recipe
```
PUT /api/recipes/1
Content-Type: application/json

{
  "title": "Updated Title",
  "cookTime": 25
}
```
**Response:** Updated recipe
**Status:** 200 (Success) | 400 (Bad Request) | 404 (Not Found)

### 5. Delete Recipe
```
DELETE /api/recipes/1
```
**Response:** Deleted recipe
**Status:** 200 (Success) | 404 (Not Found)

### 6. Search Recipes
```
GET /api/search?q=pasta
```
**Response:** Array of matching recipes
**Status:** 200 (Success) | 400 (Bad Request)

---

## ✅ Validation Rules

### Title
- Required: Yes
- Type: String
- Min Length: 3 characters
- Max Length: 100 characters

### Description
- Required: No
- Type: String
- Max Length: 500 characters

### Cook Time
- Required: Yes
- Type: Integer
- Min: 1 minute
- Max: 1440 minutes (24 hours)

### Servings
- Required: Yes
- Type: Integer
- Min: 1
- Max: 100

### Difficulty
- Required: No
- Type: String
- Allowed: "Easy", "Medium", "Hard"

### Ingredients
- Required: Yes
- Type: Array of strings
- Min Items: 1

### Instructions
- Required: Yes
- Type: Array of strings
- Min Items: 1

### Tags
- Required: No
- Type: Array of strings

---

## 🎯 Common Use Cases

### Create a Recipe
```bash
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Recipe",
    "cookTime": 30,
    "servings": 4,
    "difficulty": "Easy",
    "ingredients": ["ingredient 1", "ingredient 2"],
    "instructions": ["step 1", "step 2"],
    "tags": ["tag1", "tag2"]
  }'
```

### Get Specific Recipe
```bash
curl http://localhost:3000/api/recipes/1
```

### Search Recipes
```bash
curl "http://localhost:3000/api/search?q=pasta"
```

### Update Recipe
```bash
curl -X PUT http://localhost:3000/api/recipes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "cookTime": 25
  }'
```

### Delete Recipe
```bash
curl -X DELETE http://localhost:3000/api/recipes/1
```

---

## 🔐 Error Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Request successful |
| 201 | Created | Recipe created successfully |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Recipe doesn't exist |
| 409 | Conflict | Recipe title already exists |
| 500 | Server Error | Unexpected server error |

---

## 🛠️ Using Swagger UI

### Step 1: Open Swagger UI
Navigate to: `http://localhost:3000/swagger-ui.html`

### Step 2: Explore Endpoints
- Click any endpoint to expand
- See request/response examples
- View parameter definitions

### Step 3: Try It Out
- Click "Try it out" button
- Fill in parameters/body
- Click "Execute"
- View response

### Step 4: Check Response
- See status code
- View response body
- Check headers

---

## 📱 Integration Examples

### JavaScript/Node.js
```javascript
const response = await fetch('http://localhost:3000/api/recipes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Recipe',
    cookTime: 30,
    servings: 4,
    difficulty: 'Easy',
    ingredients: ['ingredient 1'],
    instructions: ['step 1'],
    tags: ['tag1']
  })
});

const data = await response.json();
console.log(data);
```

### Python
```python
import requests

response = requests.post('http://localhost:3000/api/recipes', json={
    'title': 'My Recipe',
    'cookTime': 30,
    'servings': 4,
    'difficulty': 'Easy',
    'ingredients': ['ingredient 1'],
    'instructions': ['step 1'],
    'tags': ['tag1']
})

print(response.json())
```

### cURL
```bash
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{"title":"My Recipe","cookTime":30,"servings":4}'
```

---

## 📖 Response Examples

### Success Response (GET /api/recipes/1)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Recipe retrieved successfully",
  "data": {
    "id": 1,
    "title": "Classic Spaghetti Carbonara",
    "description": "A traditional Italian pasta dish",
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Easy",
    "ingredients": [
      "400g spaghetti",
      "200g pancetta",
      "4 eggs",
      "100g Pecorino Romano"
    ],
    "instructions": [
      "Bring water to boil",
      "Cook pasta",
      "Make sauce",
      "Combine and serve"
    ],
    "tags": ["Italian", "Pasta"],
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Error Response (404 Not Found)
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Recipe not found",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Validation Error Response (400 Bad Request)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Invalid recipe data",
  "errors": [
    "Title must be between 3 and 100 characters",
    "Ingredients must be a non-empty array"
  ],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 🔗 Related Files

- **swagger.json** - OpenAPI specification
- **swagger-ui.html** - Interactive API docs
- **postman/Recipe-App-API.postman_collection.json** - Postman collection
- **README.md** - Project overview

---

## 💡 Tips

1. **Always include Content-Type header** when sending JSON:
   ```
   Content-Type: application/json
   ```

2. **Use query parameters for search:**
   ```
   /api/search?q=pasta
   ```

3. **Use path parameters for specific IDs:**
   ```
   /api/recipes/1
   ```

4. **Check response status code** before processing data

5. **Handle error responses gracefully** in your application

---

## 🚀 Next Steps

1. ✅ Review `swagger.json` structure
2. ✅ Open `swagger-ui.html` in browser
3. ✅ Explore all endpoints
4. ✅ Try "Execute" on a few endpoints
5. ✅ Use Postman or curl for testing
6. ✅ Integrate into your frontend

---

**Your API is now fully documented with Swagger/OpenAPI!** 📚
