import type { Course } from './models/course.types.js';
import { getCourseAvailability } from './course-availability.js';

const angularCourse: Course = {
  id: 'course-angular',
  title: 'Angular Basics',
  capacity: 30,
  approvedEnrollments: 18,
  status: 'published',
};

const fullCourse: Course = {
  id: 'course-react-full',
  title: 'React Advanced',
  capacity: 20,
  approvedEnrollments: 20,
  status: 'published',
};

const draftCourse: Course = {
  id: 'course-node-draft',
  title: 'Node.js Basics',
  capacity: 25,
  approvedEnrollments: 0,
  status: 'draft',
};

console.log('Angular Basics');
const result1 = getCourseAvailability(angularCourse);
if (result1.success) {
  console.log(JSON.stringify(result1, null, 2));
} else {
  console.log(JSON.stringify(result1, null, 2));
}

console.log('\nFull Course');
const result2 = getCourseAvailability(fullCourse);
if (result2.success) {
  console.log(JSON.stringify(result2, null, 2));
} else {
  console.log(JSON.stringify(result2, null, 2));
}

console.log('\nDraft Course');
const result3 = getCourseAvailability(draftCourse);
if (result3.success) {
  console.log(JSON.stringify(result3, null, 2));
} else {
  console.log(JSON.stringify(result3, null, 2));
}