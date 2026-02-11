import type { Course } from '../types/Course';

interface CourseItemProps {
  course: Course;
  onRemove: (id: string) => void;
}

const CourseItem = ({ course, onRemove }: CourseItemProps) => {
  return (
    <div className="card">
      <div className="card-body">
        <h2 className="card-titple">{course.title}</h2>
        <p className="card-price">{course.price}TL</p>
        <p className="card-description">{course.description}</p>
        <button 
          className="delete-btn" 
          onClick={() => onRemove(course.id)}
        >
          Sil
        </button>
      </div>
    </div>
  );
};

export default CourseItem;