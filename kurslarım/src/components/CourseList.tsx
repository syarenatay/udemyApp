import type { Course } from '../types/Course';
import CourseItem from './CourseItem';

interface CourseListProps {
  courses: Course[];
  onRemove: (id: string) => void;
}

const CourseList = ({ courses, onRemove }: CourseListProps) => {
  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseItem 
          key={course.id} 
          course={course} 
          onRemove={onRemove} 
        />
      ))}
    </div>
  );
};

export default CourseList;