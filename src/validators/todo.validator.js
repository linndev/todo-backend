import { body, param } from 'express-validator';

export const createTodoValidation = [
    body('title')
    .notEmpty().withMessage('Title is required.')
    .isLength({min: 3}).withMessage('Title must be at least 3 characters'),
];