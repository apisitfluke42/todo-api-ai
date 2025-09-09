# Todo API AI

A RESTful API for managing todo items with advanced filtering, pagination, search, and sorting capabilities.

## Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- 🔍 Text search in title and description
- 📄 Pagination support
- 🔄 Sorting by multiple fields
- ✅ Input validation
- 📝 In-memory storage
- 🚀 Express.js framework
- 📊 Structured response format

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/apisitfluke42/todo-api-ai.git
cd todo-api-ai
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. The API will be available at `http://localhost:3000`

### Scripts
```bash
npm start     # Start production server
npm run dev   # Start development server with nodemon
```

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Get All Todos
```http
GET /api/todos
```

**Query Parameters:**
- `textSearch` (string) - Search in title and description
- `page` (number) - Page number (default: 1)
- `pageSize` (number) - Items per page, max 100 (default: 10)
- `orderBy` (string) - Sort field: id, title, description, complete, createdAt, updatedAt (default: createdAt)
- `orderDirection` (string) - Sort direction: asc, desc (default: desc)

**Example Request:**
```bash
curl "http://localhost:3000/api/todos?textSearch=learn&page=1&pageSize=5&orderBy=title&orderDirection=asc"
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Learn Node.js",
      "description": "Complete Node.js tutorial",
      "complete": false,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "pageSize": 5,
    "totalItems": 1,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  },
  "filters": {
    "textSearch": "learn",
    "orderBy": "title",
    "orderDirection": "asc"
  }
}
```

#### 2. Get Todo by ID
```http
GET /api/todos/:id
```

**Example Request:**
```bash
curl http://localhost:3000/api/todos/1
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Node.js",
    "description": "Complete Node.js tutorial",
    "complete": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### 3. Create Todo
```http
POST /api/todos
```

**Request Body:**
```json
{
  "title": "Learn React", 
  "description": "Build a React application"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn React","description":"Build a React application"}'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Learn React",
    "description": "Build a React application",
    "complete": false,
    "createdAt": "2024-01-15T10:35:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  },
  "message": "Todo created successfully"
}
```

#### 4. Update Todo
```http
PUT /api/todos/:id
```

**Request Body (partial update supported):**
```json
{
  "title": "Learn Advanced React",
  "complete": true
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Advanced Node.js","complete":true}'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Advanced Node.js",
    "description": "Complete Node.js tutorial",
    "complete": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:40:00.000Z"
  },
  "message": "Todo updated successfully"
}
```

#### 5. Delete Todo
```http
DELETE /api/todos/:id
```

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/todos/1
```

**Example Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

## Project Structure

```
todo-api-ai/
├── package.json
├── app.js              # Main application file
├── models/
│   └── Todo.js         # Todo model with in-memory storage
├── controllers/
│   └── todoController.js # Business logic for todos
├── routes/
│   └── todoRoutes.js   # API route definitions
└── README.md
```

## Data Model

### Todo Object
```javascript
{
  id: number,           // Auto-generated unique identifier
  title: string,        // Required - Todo title
  description: string,  // Required - Todo description
  complete: boolean,    // Default: false
  createdAt: string,    // ISO timestamp
  updatedAt: string     // ISO timestamp
}
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## Advanced Query Examples

### Search todos containing "react"
```bash
curl "http://localhost:3000/api/todos?textSearch=react"
```

### Get page 2 with 3 items per page
```bash
curl "http://localhost:3000/api/todos?page=2&pageSize=3"
```

### Sort by title in ascending order
```bash
curl "http://localhost:3000/api/todos?orderBy=title&orderDirection=asc"
```

### Complex query with multiple parameters
```bash
curl "http://localhost:3000/api/todos?textSearch=learn&page=1&pageSize=10&orderBy=createdAt&orderDirection=desc"
```

### Get only completed todos (you can add this as a future enhancement)
```bash
# This would require additional filtering - feature suggestion
curl "http://localhost:3000/api/todos?complete=true"
```

## Testing with Postman

1. Import the following collection or manually create requests:

**GET All Todos:**
- Method: GET
- URL: `http://localhost:3000/api/todos`
- Params: Add query parameters as needed

**Create Todo:**
- Method: POST
- URL: `http://localhost:3000/api/todos`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "Test Todo",
  "description": "This is a test todo item"
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- [ ] Add user authentication
- [ ] Implement database persistence (MongoDB/PostgreSQL)
- [ ] Add todo categories/tags
- [ ] Implement due dates
- [ ] Add file attachments
- [ ] API rate limiting
- [ ] Add unit tests
- [ ] Docker containerization
- [ ] API documentation with Swagger
- [ ] Add complete status filtering

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For questions or issues, please open an issue on GitHub or contact apisit.ch42@gmail.com

---

**Happy Coding! 🚀**
```

---

## Additional Files to Create

### .gitignore (Detailed Node.js .gitignore)
```gitignore
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
package-lock.json
yarn.lock

# Environment Variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Build directories
dist/
build/
public/
coverage/

# Logs
logs
*.log

# Runtime and cache
.npm
.eslintcache
.node_repl_history

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# IDE and Editor files
.vscode/
.idea/
*.swp
*.swo
*~

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
Desktop.ini

# Testing
coverage/
.nyc_output/
.coverage/
*.lcov

# Temporary files
tmp/
temp/

# Database files (if you add database later)
*.sqlite
*.sqlite3
*.db

# API documentation
docs/api/

# Deployment files
.vercel
.netlify/
.serverless/
```

### LICENSE (MIT License example)
```
MIT License

Copyright (c) 2024  Apisit Cheawkhetwit

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
