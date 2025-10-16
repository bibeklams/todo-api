const express=require('express');
const Task=require('../models/todoModels');
const todoRouter=express.Router();

todoRouter.get('/',async(req,res)=>{
  const todos=await Task.find();
  res.json(todos);
});
todoRouter.post('/',async(req,res)=>{
  const newTodo=await Task(req.body);
  await newTodo.save();
  res.json(newTodo);
});
todoRouter.get('/:id',async(req,res)=>{
  const todo=await Task.findById(req.params.id);
  res.json(todo);
});
todoRouter.put('/:id',async(req,res)=>{
  const updateTask=await Task.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(updateTask);
});
todoRouter.delete('/:id',async(req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({message:'Data has Been Deleted'});
});
// ✅ Mark task as completed
todoRouter.patch('/complete/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: true },
      { new: true } // return updated document
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task marked as completed', task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports=todoRouter;