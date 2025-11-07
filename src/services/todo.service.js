import Todo from '../models/todo.js';

let self;
function TodoService(){
    self = this;
    self.model = Todo;
}

TodoService.prototype = {
    getAll:(req) => {
        return new Promise(async(resolve, reject)=> {
            try{
                const response = await self.model.find().sort('createdAt: -1');
                resolve(response)
            }catch(error){
                reject(error)
            }
        })
    },
    create: (req) => {
        return new Promise(async(resolve, reject)=> {
            try{
                const { title } = req.body;
                const response = await self.model.create({title})
                resolve(response)
            }catch(error){
                reject(error)
            }
        })
    },
    markAsCompleted: (req) => {
        return new Promise(async(resolve, reject)=> {
            try{
                const id = req.params.id;
                const response = await self.model.findByIdAndUpdate(id, {
                    completed: true
                }, {
                    new : true
                })

                resolve(response)
            }catch(error){
                reject(error)
            }
        })
    }
}

export default TodoService;