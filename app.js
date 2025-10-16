const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
const todoRouter=require('./router/todoRouter');
const port=process.env.PORT||3001;
const mongoUrl=process.env.MONGO_URL;
const app=express();

mongoose.connect(mongoUrl)
.then(()=>console.log('MongoDB is connected'))
.catch((err)=>console.log(err));

app.use(express.json());

app.use('/api/todo',todoRouter);

app.listen(port,()=>{
  console.log(`server is connected to http://localhost:${port}`);
});