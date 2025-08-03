import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import userRoutes from './routes/userRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import chalk from 'chalk'
import cors from 'cors'

dotenv.config();
const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/users',userRoutes);
app.use('/api/todos',todoRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log(chalk.blue.bold("MongoDB Connected"));
    app.listen(5000,() => {
        console.log(chalk.red("server running on http://localhost:5000"));
    })
})
.catch((err)=>{
    console.log(err)
})