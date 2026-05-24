import { User, LessonProgress } from '@/types';

// Base API URL from environment variable
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const userAPI = {
  getUserById: async (id: string): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }

    return response.json();
  },

  getUsers: async (): Promise<User[]> => {
    const response = await fetch(`${API_URL}/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }

    return response.json();
  },

  // Lesson Progress APIs
  getUserLessonProgress: async (userId: string, token: string): Promise<LessonProgress[]> => {
    const response = await fetch(`${API_URL}/lesson-progress/user/${userId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user lesson progress');
    }

    return response.json();
  },

  getLessonProgress: async (lessonId: string, token: string): Promise<LessonProgress[]> => {
    const response = await fetch(`${API_URL}/lesson-progress/lesson/${lessonId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch lesson progress');
    }

    return response.json();
  },

  getUserProgressForLesson: async (userId: string, lessonId: string, token: string): Promise<LessonProgress> => {
    const response = await fetch(`${API_URL}/lesson-progress?userId=${userId}&lessonId=${lessonId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user progress for lesson');
    }

    return response.json();
  },

  updateLessonProgress: async (progressData: Omit<LessonProgress, 'id'>, token: string): Promise<LessonProgress> => {
    const response = await fetch(`${API_URL}/lesson-progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(progressData),
    });

    if (!response.ok) {
      throw new Error('Failed to update lesson progress');
    }

    return response.json();
  },

  updateLessonProgressById: async (id: string, progressData: Partial<LessonProgress>, token: string): Promise<LessonProgress> => {
    const response = await fetch(`${API_URL}/lesson-progress/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(progressData),
    });

    if (!response.ok) {
      throw new Error('Failed to update lesson progress');
    }

    return response.json();
  }
};
