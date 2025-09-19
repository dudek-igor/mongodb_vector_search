# Vector Search API

## Task Objective

API that performs vector search in MongoDB Atlas database. The API searches for 10 closest movies from the `sample_mflix.embedded_movies` collection that were produced before 1950, using cosine similarity.

### Functionality

- **Vector Search**: API accepts a 1536-dimensional vector and searches for the closest movies
- **Filtering**: Automatically filters movies produced before 1950 (`year < 1950`)
- **Results**: Returns 10 movies with title, plot description, and similarity score
- **Validation**: Validates vector correctness (dimensions, numeric values)

### Architecture

The application was built following SOLID principles and design patterns:

- **Modular Structure**: Each module has its own controller, service, router, and model
- **Data Validation**: Uses Zod for input vector validation
- **Error Handling**: Centralized error handling with custom `AppError` class
- **Configuration**: Validated environment configuration using Zod
- **TypeScript**: Full typing with interfaces and types

### Project Structure

```
src/
├── app-server.ts              # Main Express server class
├── index.ts                   # Application entry point
├── config/
│   └── environment.config.ts  # Environment configuration
├── database/
│   └── mongo-database.ts      # MongoDB connection
├── middlewares/
│   ├── error.middleware.ts    # Error handling
│   └── validation.middleware.ts # Data validation
├── modules/movies/
│   ├── movies.controller.ts   # Movies controller
│   ├── movies.dto.ts         # DTO definitions
│   ├── movies.model.ts       # Mongoose model
│   ├── movies.router.ts      # Routing
│   └── movies.service.ts     # Business logic
└── utils/
    └── app-error.utility.ts  # Error class
```

### API Endpoint

```
POST /movies/search
Content-Type: application/json

{
  "vector": [0.006887392, -0.04344056, ...] // 1536-dimensional vector
}
```

### Response

```json
{
  "success": true,
  "data": [
    {
      "title": "Movie Title",
      "plot": "Movie plot description",
      "score": 0.95
    }
  ]
}
```

### Technical Requirements

- Node.js >= 22.0.0
- MongoDB Atlas with Vector Search enabled
- Vector index with "cosine" similarity function on `plot_embedding` field and filtering on `year` field

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js >= 22.0.0
- MongoDB Atlas account with sample dataset loaded
- Vector Search index configured

### Installation

```bash
# Clone repository
git clone https://github.com/dudek-igor/mongodb_vector_search
cd mongodb_vector_search

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### Example of Environment Variables

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
PORT=3000
NODE_ENV=development
```

### Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

### Testing the API

```bash
# Example request
curl -X POST http://localhost:3000/movies/search \
  -H "Content-Type: application/json" \
  -d '{"vector": [0.006887392, -0.04344056, ...]}'
```

---

## 🛠️ Development Tools

### Code Quality

- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting
- **TypeScript**: Type safety and modern JavaScript features

### Scripts

```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter
npm run lint:fix     # Fix linting issues
npm run format       # Format code
```

---

## 📊 Vector Search Implementation

### MongoDB Aggregation Pipeline

The vector search is implemented using MongoDB's `$vectorSearch` operator:

```javascript
const pipeline = [
  {
    $vectorSearch: {
      filter: { year: { $lt: 1950 } },
      index: "vector_index",
      path: "plot_embedding",
      queryVector,
      numCandidates: 150,
      limit: 10,
    },
  },
  {
    $project: {
      _id: 0,
      title: 1,
      plot: 1,
      score: { $meta: "vectorSearchScore" },
    },
  },
];
```

### Key Features

- **Cosine Similarity**: Uses cosine similarity for vector comparison
- **Pre-filtering**: Filters movies before vector search for better performance
- **Score Calculation**: Returns similarity scores for ranking results
- **Limit Control**: Returns exactly 10 most similar movies

---

## 🎯 Task Completion

### ✅ Completed Requirements

1. ✅ Node.js Express.js API created
2. ✅ MongoDB Atlas connection established
3. ✅ Sample dataset (`sample_mflix.embedded_movies`) utilized
4. ✅ Vector Search Index created on `plot_embedding` field
5. ✅ Cosine similarity function implemented
6. ✅ Movies filtered by year < 1950
7. ✅ 10 closest movies returned with title, plot, and similarity score
8. ✅ Vector validation implemented (1536 dimensions)
9. ✅ Error handling and validation middleware
10. ✅ TypeScript implementation with proper typing

### 📁 Deliverables

- Complete source code with TypeScript
- Working API endpoint for vector search
- Comprehensive error handling
- Input validation
- Production-ready code structure
