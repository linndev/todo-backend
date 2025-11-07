# Todo Backend API

A RESTful API backend for a Todo application built with Node.js, Express, and MongoDB.

## Features

- Create, read, update
- Input validation using express-validator
- MongoDB database integration with Mongoose
- CORS enabled for cross-origin requests
- Environment-based configuration

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 14.x or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (version 4.x or higher) - [Download MongoDB](https://www.mongodb.com/try/download/community)
  - Make sure MongoDB is running on your system
  - You can use MongoDB Atlas (cloud) or local MongoDB instance

## Installation

Follow these steps to set up and run the project:

### Step 1: Clone the Repository

```bash
git clone https://github.com/linndev/todo-backend.git
cd todo-be
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install the following dependencies:
- `express` - Web framework for Node.js
- `mongoose` - MongoDB object modeling tool
- `dotenv` - Environment variable management
- `cors` - Cross-Origin Resource Sharing middleware
- `express-validator` - Input validation middleware
- `nodemon` - Development tool for auto-restarting the server

### Step 3: Configure Environment Variables

1. Copy the `.env.example` file to create your `.env` file:

```bash
copy .env.example .env
```

**Note for Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

**Note for Linux/Mac:**
```bash
cp .env.example .env
```

2. Open the `.env` file and update the values according to your setup:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todo_db
```

**Configuration Options:**
- `PORT`: The port number on which the server will run (default: 5000)
- `MONGODB_URI`: MongoDB connection string
  - For local MongoDB: `mongodb://localhost:27017/todo_db`
  - For MongoDB Atlas: `mongodb+srv://<username>:<password>@cluster.mongodb.net/todo_db`

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

**For local MongoDB:**
- Windows: MongoDB should start automatically as a service, or run `mongod` in a terminal
- Linux/Mac: Run `sudo systemctl start mongod` or `brew services start mongodb-community`

**For MongoDB Atlas:**
- No local setup needed, just use your Atlas connection string in the `.env` file

### Step 5: Run the Application

#### Development Mode (with auto-reload)

```bash
npm run dev
```

This will start the server using `nodemon`, which automatically restarts the server when you make changes to the code.

#### Production Mode

```bash
node src/app.js
```

The server will start and you should see:
```
Successfully connected MONGODB.
Server is running on port 5000
```

## API Endpoints

The API base URL is: `http://localhost:5000/api/v1/todos`

### Available Endpoints

- `GET /api/v1/todos` - Get all todos
- `GET /api/v1/todos/:id` - Get a specific todo by ID
- `POST /api/v1/todos` - Create a new todo
- `PUT /api/v1/todos/:id` - Update a todo by ID
- `DELETE /api/v1/todos/:id` - Delete a todo by ID

## Project Structure

```
todo-be/
├── src/
│   ├── app.js                 # Main application entry point
│   ├── config/
│   │   └── database.js        # MongoDB connection configuration
│   ├── controllers/
│   │   └── todo.controller.js # Todo business logic
│   ├── middlewares/
│   │   └── validation.middleware.js # Validation middleware
│   ├── models/
│   │   └── todo.js            # Todo Mongoose model
│   ├── routes/
│   │   └── todo.js            # Todo routes
│   ├── services/
│   │   └── todo.service.js    # Todo service layer
│   └── validators/
│       └── todo.validator.js  # Input validation rules
├── .env.example               # Environment variables template
├── .env                       # Your environment variables (create this)
├── package.json               # Project dependencies and scripts
└── README.md                  # This file
```

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running: Check if the MongoDB service is active
- Verify connection string: Make sure your `MONGODB_URI` in `.env` is correct
- Check MongoDB logs for any errors

### Port Already in Use

If you get an error that port 5000 is already in use:
- Change the `PORT` value in your `.env` file to a different port (e.g., 3000, 8000)
- Or stop the application using that port

### Module Not Found Errors

If you encounter module-related errors:
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **express-validator** - Input validation
- **nodemon** - Development tool

## License

ISC

## Author

[Your Name]

