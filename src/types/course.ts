export interface Course {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  createdAt: string;
  updatedAt?: string;
  createdBy: {
    id: number;
    username: string;
    email: string;
    role: string;
  };
  enrolledUsers?: Array<{
    id: number;
    username: string;
    email: string;
    role: string;
  }>;
  modules?: Module[];
}

export interface Module {
  id: number;
  title: string;
  description: string;
  orderNumber: number;
  createdAt: string;
  updatedAt?: string;
  course: {
    id: number;
    title: string;
  };
  lessons?: Lesson[];
}

export interface Lesson {
  id: number;
  title: string;
  content: string;
  orderNumber: number;
  videoUrl?: string;
  createdAt: string;
  updatedAt?: string;
  module: {
    id: number;
    title: string;
  };
}
