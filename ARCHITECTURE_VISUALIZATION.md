# 🏗️ Enterprise Architecture Visualization

## Complete Request Lifecycle

```
┌─────────────────────────────────────────────────────────────────┐
│                     HTTP REQUEST                                 │
│                    GET /api/v1/recipes/1                         │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVER ENTRY POINT                            │
│                    src/server.js                                 │
│  - Load environment variables (.env)                            │
│  - Create Express app                                           │
│  - Start listening on PORT                                      │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   EXPRESS APP SETUP                              │
│                    src/app.js                                    │
│  - Configure middleware                                         │
│  - Register routes                                              │
│  - Setup error handling                                         │
└──────────────────────────┬──────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│CORS Middleware│ │Logger         │ │Error Handler │
│corsConfig.js │ │requestLogger  │ │errorHandler  │
│              │ │.js            │ │.js           │
└──────────────┘ └──────────────┘ └──────────────┘
        │                 │                 │
        └─────────────────┼─────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    ROUTE MATCHING                                │
│                  src/routes/v1/recipes.js                        │
│  - Match request path and method                                │
│  - Validate path parameters                                     │
│  - Chain middleware for this route                              │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                VALIDATION MIDDLEWARE                             │
│               src/middleware/validation.js                       │
│  - Validate request body (POST/PUT)                             │
│  - Validate path parameters                                     │
│  - Sanitize input                                               │
│  ✓ If valid → attach to req.validatedBody                       │
│  ✗ If invalid → throw AppError (caught by error handler)       │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   CONTROLLER LAYER                               │
│              src/controllers/recipeController.js                 │
│  - Handle HTTP request                                          │
│  - Call appropriate service method                              │
│  - Format and send response                                     │
│                                                                  │
│  Example: getRecipeById(req, res, next) {                       │
│    try {                                                        │
│      const recipe = recipeService.getRecipeById(req.recipeId)   │
│      res.json(formatSuccess(recipe))                            │
│    } catch (error) {                                            │
│      next(error) // Pass to error handler                       │
│    }                                                            │
│  }                                                              │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   SERVICE LAYER                                  │
│              src/services/recipeService.js                       │
│  - Business logic                                               │
│  - Data validation                                              │
│  - Call data layer                                              │
│                                                                  │
│  Example: getRecipeById(id) {                                   │
│    const recipe = this.getAllRecipes()                          │
│      .find(r => r.id === id)                                    │
│                                                                  │
│    if (!recipe)                                                 │
│      throw new AppError('Not found')                            │
│                                                                  │
│    logger.info(`Recipe fetched: ${recipe.title}`)               │
│    return recipe                                                │
│  }                                                              │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DATA LAYER                                     │
│              src/services/recipeService.js                       │
│  - Read from recipes.json file                                  │
│  - Parse JSON                                                   │
│  - Return data to service                                       │
│                                                                  │
│  If error → Logger records error → AppError thrown              │
└──────────────────────────┬──────────────────────────────────────┘
                          │
                    ┌─────┴─────┐
                    │           │
              ✓ SUCCESS    ✗ ERROR
                    │           │
                    ▼           ▼
        ┌──────────────────┐ ┌──────────────────┐
        │ Response         │ │ Error Handler    │
        │ Formatter        │ │ Middleware       │
        │ formatSuccess()  │ │ errorHandler()   │
        │                  │ │                  │
        │ Response:        │ │ Logs error       │
        │ {                │ │ Formats error    │
        │   success: true, │ │ Sends response   │
        │   statusCode:200 │ │                  │
        │   data: {...}    │ │ Response:        │
        │ }                │ │ {                │
        └────────┬─────────┘ │   success:false, │
                 │           │   statusCode:404 │
                 │           │   message:"..."  │
                 │           │ }                │
                 │           └────────┬─────────┘
                 │                    │
                 └────────┬───────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   HTTP RESPONSE                                  │
│            Status 200 / 400 / 404 / 500                         │
│            JSON body with formatted response                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## File Relationships

```
┌──────────────────────────────────────────────────────────┐
│                    server.js                             │
│              (Entry Point & Server)                      │
└────────────────────┬─────────────────────────────────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │      app.js           │
         │   (Express Setup)     │
         └───────────────────────┘
                     │
     ┌───────────────┼───────────────┐
     │               │               │
     ▼               ▼               ▼
 ┌────────┐    ┌─────────┐    ┌──────────┐
 │Routes  │    │Middleware│   │Config    │
 │   v1/  │    │ - error  │   │constants │
 │recipes │    │ - valid  │   │env       │
 │        │    │ - logger │   │logger    │
 └────────┘    │ - cors   │   └──────────┘
     │         └─────────┘
     │             │
     └──────┬──────┘
            │
            ▼
     ┌──────────────────┐
     │  Controllers     │
     │  recipeController│
     └──────────────────┘
            │
            ▼
     ┌──────────────────┐
     │   Services       │
     │  recipeService   │
     └──────────────────┘
            │
            ▼
     ┌──────────────────┐
     │   Data Layer     │
     │  recipes.json    │
     │   File I/O       │
     └──────────────────┘

     ┌──────────────────┐
     │     Utils        │
     │ validators       │
     │ responseFormatter│
     └──────────────────┘
```

---

## Layer Separation

```
┌─────────────────────────────────────────┐
│        PRESENTATION LAYER               │
│   (How requests/responses look)         │
│  - Middleware                           │
│  - Response formatting                  │
│  - Error handling                       │
└─────────────────────────────────────────┘
              ↕ (HTTP)
┌─────────────────────────────────────────┐
│       APPLICATION LAYER                 │
│   (What business needs to do)           │
│  - Controllers                          │
│  - Request handling                     │
│  - Orchestration                        │
└─────────────────────────────────────────┘
              ↕ (Method Calls)
┌─────────────────────────────────────────┐
│       BUSINESS LOGIC LAYER              │
│   (How business works)                  │
│  - Services                             │
│  - Business rules                       │
│  - Calculations                         │
└─────────────────────────────────────────┘
              ↕ (Function Calls)
┌─────────────────────────────────────────┐
│       DATA LAYER                        │
│   (Where data lives)                    │
│  - Database/File I/O                    │
│  - Query operations                     │
│  - Persistence                          │
└─────────────────────────────────────────┘
```

---

## Error Flow

```
Error Occurs
     │
     ├─→ In middleware (cors, logger)
     │      │
     │      └─→ Caught by error handler
     │
     ├─→ In validation
     │      │
     │      └─→ Throw AppError
     │           │
     │           └─→ Caught by error handler
     │
     ├─→ In controller
     │      │
     │      └─→ try-catch → next(error)
     │           │
     │           └─→ Caught by error handler
     │
     ├─→ In service
     │      │
     │      └─→ throw AppError
     │           │
     │           └─→ Caught in controller
     │               │
     │               └─→ Caught by error handler
     │
     └─→ In data layer
            │
            └─→ Logger records error
                │
                └─→ Throw AppError
                    │
                    └─→ Caught in service → controller
                        │
                        └─→ Caught by error handler

Error Handler
     │
     ├─→ Log error
     ├─→ Determine status code
     ├─→ Format error response
     └─→ Send to client
```

---

## Response Format

```
Success Response (200/201)
{
  "success": true,
  "statusCode": 200,
  "message": "Recipe retrieved successfully",
  "data": {
    "id": 1,
    "title": "Spaghetti Carbonara",
    ...
  },
  "timestamp": "2026-05-17T10:30:00.000Z"
}

Error Response (400/404/500)
{
  "success": false,
  "statusCode": 404,
  "message": "Recipe not found",
  "errors": [
    "Recipe with ID 999 does not exist"
  ],
  "timestamp": "2026-05-17T10:30:00.000Z"
}
```

---

## Testing Architecture

```
Unit Tests
    ├─→ Service Tests (Business logic)
    │   └─→ Mock data layer
    │
    ├─→ Controller Tests (Request handling)
    │   └─→ Mock service
    │
    └─→ Middleware Tests (Validation, etc.)

Integration Tests
    ├─→ Service + Data layer
    ├─→ Controller + Service
    └─→ Full request flow

E2E Tests
    └─→ API + Database

Each layer independently testable!
```

---

**Visual guide complete!** Now you can see how everything connects. 🎯
