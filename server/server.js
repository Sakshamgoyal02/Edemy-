import express from 'express'
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/mongodb.js';
import { clerkWebhooks, stripeWebhooks} from './controllers/webhooks.js';
import educatorRouter from './routes/educatorRoutes.js';
import { clerkMiddleware } from '@clerk/express';
import connectCloudinary from './configs/cloudinary.js';
import CourseRouter from './routes/courseRoutes.js';
import userRouter from './routes/userRoutes.js';


// Initalize Express
const app = express();

// connect to db
await connectDB()
await connectCloudinary()

// Middlewares
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://edemy-frontend-taupe.vercel.app'
  ],
  credentials: true
}));


app.use(clerkMiddleware());

// Routes
app.get('/', (req, res)=> res.send("API is working"));
app.post('/clerk', express.json(), clerkWebhooks);

app.use('/api/educator', express.json(), educatorRouter);
app.use('/api/course', express.json(), CourseRouter);
app.use('/api/user', express.json(), userRouter);
app.post('/stripe', express.raw({ type: 'application/json'}), stripeWebhooks);




// Port
const PORT = process.env.PORT || 5000 ;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})