import TodoService from "../services/todo.service.js";

const todoService = new TodoService();

export const getAllTodos = async(req, res) => {
    try{
        const result = await todoService.getAll(req);
        res.status(200).json({
            success: true,
            message: 'Successfully retrieved.',
            data: result
        })
    }catch(error){
        res.status(500).json({
            success: false, 
            message: 'Todo data retrieved failed.',
            error: error.message
        })
    }
}

export const createTodo = async(req, res) => {
    try{
        const result = await todoService.create(req);
        res.status(200).json({
            success: false,
            message: 'Successfully created',
            data: result
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: 'Todo create failed.',
            error: error.message
        })
    }
}

export const markAsCompleted = async(req, res) => {
    try{
        const result = await todoService.markAsCompleted(req);
        res.status(200).json({
            success: false,
            message: 'Successfully updated.',
            data: result
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: 'Todo mark as completed failed.',
            error: error.message
        })
    }
}