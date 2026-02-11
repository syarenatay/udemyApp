import { useState, useEffect } from 'react';
import type { Course } from '../types/Course';
import { getCourses, deleteCourseById, addCourse } from '../services/courseService';

export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  const fetchCourses = async () => {
    try {
      const response = await getCourses();
      setCourses(response.data);
    } catch (error) {
      console.error("Kurslar yüklenirken hata oluştu:", error);
    }
  };

  const removeCourse = async (id: string) => {
    try {
      await deleteCourseById(id);
      // Silme işleminden sonra arayüzü güncelle
      setCourses(prev => prev.filter(course => course.id !== id));
    } catch (error) {
      console.error("Kurs silinirken hata oluştu:", error);
    }
  };


  const createCourse = async (course: Omit<Course, "id">) => {
    try {
      const response = await addCourse(course);
      // Yeni kursu arayüze ekle
      setCourses(prev => [...prev, response.data]);
    } catch (error) {
      console.error("Kurs eklenirken hata oluştu:", error);
    }
  };  

  useEffect(() => {
    fetchCourses();
  }, []);

  return { courses, removeCourse, createCourse };
};