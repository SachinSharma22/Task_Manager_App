import Todo from '../models/Todo.js'
export const createTodo = async(req,res) => {
    const {title} = req.body;
    try {
        const todo = await Todo.create({title, userId:req.user.id})
        res.status(201).json(todo)
    } catch (error) {
        res.status(500).json({message:"Error Creating todo"})
    }
};

export const getTodos = async (req,res) => {
    try {
        const todos = await Todo.find({userId:req.user.id});
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({message:"Error fatching data"})
    }
};

export const updateTodo = async (req, res) => {
  const { title, completed, mode } = req.body;
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, completed, mode },
      { new: true }
    );
    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    await Todo.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task" });
  }
};
