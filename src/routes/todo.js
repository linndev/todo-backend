import express from 'express';
import validate from '../middlewares/validation.middleware.js';
import { createTodoValidation } from '../validators/todo.validator.js';
import { createTodo, getAllTodos, markAsCompleted } from '../controllers/todo.controller.js';

const router = express.Router();

router.get('/', getAllTodos)
      .post('/', createTodoValidation, validate, createTodo)
      .put('/:id', markAsCompleted);

export default router;

