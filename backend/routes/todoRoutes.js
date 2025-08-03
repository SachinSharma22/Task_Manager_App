import express from 'express'
import { createTodo,getTodos, updateTodo, deleteTodo } from '../controller/todoController.js'
import auth from '../middleware/auth.js'

const router = express.Router();

router.post('/create', auth,createTodo)
router.get('/mytodos',auth, getTodos);
router.put('/update/:id', auth, updateTodo);
router.delete('/delete/:id', auth, deleteTodo);


export default router;