import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors';
dotenv.config({});

import {connectDB} from './config/database.js';
import todoRoutes from './routes/todo.js';

connectDB();

const port = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(cors());
app.get("/", (req, res)=> {
    res.send("Welcome, Todo APP");
})

app.use('/api/v1/todos', todoRoutes);

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})