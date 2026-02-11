import { useCourses } from './hooks/useCourses';
import CourseList from './components/CourseList';
import './App.css'; // Tasarım için buraya CSS ekleyeceğiz
import { CourseCreate } from './components/CourseCreate';

function App() {
  const { courses, removeCourse, createCourse } = useCourses();

  return (
    <div className="app-container">
      <h1 className="main-title">Kurslarım</h1>
      <CourseCreate onAdd={createCourse}/>
      <CourseList courses={courses} onRemove={removeCourse} />
    </div>
  );
}

export default App;