import { Course, Module, Lesson } from '@/types';

// Base API URL from environment variable
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const courseAPI = {
  getAllCourses: async (): Promise<Course[]> => {
    const response = await fetch(`${API_URL}/courses`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }

    return response.json();
  },

  getCourseById: async (id: string): Promise<Course> => {
    const response = await fetch(`${API_URL}/courses/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch course');
    }

    return response.json();
  },

  createCourse: async (courseData: Omit<Course, 'id'>, token: string): Promise<Course> => {
    const response = await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(courseData),
    });

    if (!response.ok) {
      throw new Error('Failed to create course');
    }

    return response.json();
  },

  updateCourse: async (id: string, courseData: Partial<Course>, token: string): Promise<Course> => {
    const response = await fetch(`${API_URL}/courses/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(courseData),
    });

    if (!response.ok) {
      throw new Error('Failed to update course');
    }

    return response.json();
  },

  deleteCourse: async (id: string, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/courses/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete course');
    }
  },

  getCoursesByUserId: async (userId: string): Promise<Course[]> => {
    const response = await fetch(`${API_URL}/courses/user/${userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user courses');
    }

    return response.json();
  },

  // Module APIs
  getModulesByCourseId: async (courseId: string): Promise<Module[]> => {
    const response = await fetch(`${API_URL}/modules/course/${courseId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch modules');
    }

    return response.json();
  },

  createModule: async (moduleData: Omit<Module, 'id'>, token: string): Promise<Module> => {
    const response = await fetch(`${API_URL}/modules`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(moduleData),
    });

    if (!response.ok) {
      throw new Error('Failed to create module');
    }

    return response.json();
  },

  // Lesson APIs
  getLessonsByModuleId: async (moduleId: string): Promise<Lesson[]> => {
    const response = await fetch(`${API_URL}/lessons/module/${moduleId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch lessons');
    }

    return response.json();
  },

  createLesson: async (lessonData: Omit<Lesson, 'id'>, token: string): Promise<Lesson> => {
    const response = await fetch(`${API_URL}/lessons`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(lessonData),
    });

    if (!response.ok) {
      throw new Error('Failed to create lesson');
    }

    return response.json();
  }
};
