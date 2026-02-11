import axios from "axios";
import type { Course } from "../types/Course";

// json-server'ı başlattığın port
const API_URL = "http://localhost:3000/courses";

export const getCourses = () => axios.get<Course[]>(API_URL);

export const deleteCourseById = (id: string) => axios.delete(`${API_URL}/${id}`);

export const addCourse = (course: Omit<Course, "id">) => axios.post(`${API_URL}`, course);