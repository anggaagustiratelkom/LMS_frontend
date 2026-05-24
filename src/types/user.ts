export interface User {
  id: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'INSTRUCTOR' | 'STUDENT';
  createdAt: string;
  updatedAt?: string;
}

export interface LessonProgress {
  id: number;
  completed: boolean;
  lastAccessedAt: string;
  createdAt: string;
  updatedAt?: string;
  user: {
    id: number;
    username: string;
    email: string;
    role: string;
  };
  lesson: {
    id: number;
    title: string;
    module: {
      id: number;
      title: string;
      course: {
        id: number;
        title: string;
      };
    };
  };
}

export interface Article {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  createdBy: {
    id: number;
    username: string;
    email: string;
    role: string;
  };
}
