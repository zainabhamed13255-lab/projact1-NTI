import type { Course } from './models/course.types.js';
import type { ApiResult } from './models/api-result.types.js';

type Availability = 'open' | 'full' | 'unavailable'; 
interface CourseAvailability {
  courseId: string;
  remainingSeats: number;
  availability: Availability;
}


export function getCourseAvailability(
  course: Course
): ApiResult<CourseAvailability> {
  
  
  const remainingSeats = Math.max(
    0,
    course.capacity - course.approvedEnrollments
  );


  if (course.status === 'draft' || course.status === 'archived') {
    return {
      success: false,
      error: 'Course is unavailable',
    };
  }

  
  if (remainingSeats === 0) {
    return {
      success: false,
      error: 'Course is full',
    };
  }

  
  return {
    success: true,
    data: {
      courseId: course.id,
      remainingSeats,
      availability: 'open',
    },
  };
}