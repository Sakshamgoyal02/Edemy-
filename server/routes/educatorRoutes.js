import express from 'express'
import { updateRoleToEducator, addCourse, getEducatorCourses, educatorDashboardData, getEnrolledStudentsData } from '../controllers/educatorController.js'
import upload from '../configs/multer.js';
import {protectEducator} from '../middlewares/authMiddleware.js';


const educatorRouter = express.Router();

// Route to Add educator role
educatorRouter.get('/update-role', updateRoleToEducator)

// Route to add course
educatorRouter.post('/add-course', protectEducator, upload.single('image'), addCourse)

// Route to get educator courses
educatorRouter.get('/courses', protectEducator, getEducatorCourses);

// Route for educator dashboard data 
educatorRouter.get('/dashboard', protectEducator, educatorDashboardData);

// Route for enrolled students data
educatorRouter.get('/enrolled-students', protectEducator, getEnrolledStudentsData);

export default educatorRouter;