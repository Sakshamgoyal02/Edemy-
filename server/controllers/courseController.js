import Course from "../models/Course.js";

//  Get all courses
export const getAllCourse = async (req, res) => {
    try {
        const courses = await Course.find({isPublished:true}).select(['-courseContent', '-enrolledStudents']).populate({path: 'educator'});
        
        res.status(200).json({success:true, courses})
    } catch (error) {
        res.status(500).json({success:false, message:error.message})
    }
}

// Get course by id
export const getCourseId = async (req, res) => {
    const {id} = req.params;
    try {
         const courseData = await Course.findById(id).populate({path: 'educator'});

    // remove lectureurl if ispreviewfree is false
    courseData.courseContent.forEach(chapter => {
        chapter.chapterContent.forEach(lecture => {
            if(!lecture.isPreviewfree){
                lecture.lectureUrl = "" ;
            }
        })
    })
        res.status(200).json({seccess:true, courseData})
    } catch (error) {
        res.status(500).json({success:false, message:error.message})
    }
}