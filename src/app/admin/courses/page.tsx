import { useEffect, useState } from 'react';
import { courseAPI, userAPI, authAPI } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const router = useRouter();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [selectedInstructorId, setSelectedInstructorId] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // In a real app, you would get the token from storage
        const mockToken = 'mock-jwt-token';
        
        // Fetch courses
        const courseList = await courseAPI.getAllCourses();
        setCourses(courseList);
        
        // Fetch instructors and admins for dropdown
        const allUsers = await userAPI.getUsers();
        const instructorsAndAdmins = allUsers.filter(
          user => user.role === 'INSTRUCTOR' || user.role === 'ADMIN'
        );
        setUsers(instructorsAndAdmins);
      } catch (err: any) {
        setError(err.message || 'Failed to load data');
        // If auth fails, redirect to login
        if (err.message.includes('Failed to fetch profile') || 
            err.message.includes('Invalid credentials')) {
          router.push('/auth/login');
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleCreateCourse = async () => {
    try {
      setLoading(true);
      const mockToken = 'mock-jwt-token';
      
      const courseData = {
        title,
        description,
        thumbnailUrl: thumbnailUrl || 'https://via.placeholder.com/300x200',
        createdBy: {
          id: parseInt(selectedInstructorId)
        }
      };
      
      await courseAPI.createCourse(courseData, mockToken);
      setShowCreateModal(false);
      // Reset form
      setTitle('');
      setDescription('');
      setThumbnailUrl('');
      setSelectedInstructorId('');
      
      // Refetch courses
      const courseList = await courseAPI.getAllCourses();
      setCourses(courseList);
    } catch (err: any) {
      setError(err.message || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId: number) => {
    if (!window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }

    try {
      setLoading(true);
      const mockToken = 'mock-jwt-token';
      await courseAPI.deleteCourse(courseId.toString(), mockToken);
      
      // Refetch courses
      const courseList = await courseAPI.getAllCourses();
      setCourses(courseList);
    } catch (err: any) {
      setError(err.message || 'Failed to delete course');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-red-50 border border-red-200 rounded-md text-red-600 p-4 max-w-md w-full">
          <h3 className="text-lg font-medium mb-2">Error</h3>
          <p>{error}</p>
          <div className="mt-4 text-center">
            <button 
              onClick={() => router.push('/dashboard')}
              className="text-indigo-600 hover:text-indigo-500 underline"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <img className="h-8 w-8" src="https://via.placeholder.com/40" alt="Logo" />
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <a href="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50">
                    Dashboard
                  </a>
                  <a href="/courses" className="px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50">
                    Courses
                  </a>
                  <a href="/admin" className="px-3 py-2 rounded-md text-sm font-medium text-indigo-600 font-semibold">
                    Admin
                  </a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                {/* Profile placeholder */}
                <div className="relative">
                  <div className="absolute -inset-2.5"></div>
                  <button type="button" className="bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                    <span className="sr-only">View notifications</span>
                    <!-- Heroicon name: outline/bell -->
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.102V11a2.002 2.002 0 10-4 0v3.102a2.032 2.032 0 01-.595-1.405H5l1.405 1.405A2.032 2.032 0 015 17.102V19a2.002 2.002 0 002 2h10a2.002 2.002 0 002-2v-1.898z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Manage Courses
            </div>
            
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent text-sm font-medium rounded-md text-white hover:bg-indigo-700 hover:bg-indigo-600"
              >
                Create New Course
              </button>
            </div>
          </div>

          {/* Create Course Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg w-full max-w-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Course</h2>
                
                <form onSubmit={(e) => { e.preventDefault(); handleCreateCourse(); }}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course Title
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      required
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Thumbnail URL
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Instructor
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={selectedInstructorId}
                      onChange={(e) => setSelectedInstructorId(e.target.value)}
                    >
                      <option value="">Select Instructor</option>
                      {users.map(user => (
                        <option key={user.id} value={user.id}>
                          {user.username} ({user.role})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      {loading ? 'Creating...' : 'Create Course'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Courses List */}
          <div className="space-y-4">
            {courses.length > 0 ? (
              courses.map((course) => (
                <div key={course.id} className="bg-white border border-gray-200 rounded-lg shadow">
                  <div className="flex justify-between items-start p-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">
                        {course.description.substring(0, 100)}{course.description.length > 100 ? '...' : ''}
                      </p>
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span>By: {course.createdBy?.username}</span>
                        <span>|</span>
                        <span>{new Date(course.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => router.push(`/courses/${course.id}`)}
                        className="px-3 py-1 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="px-3 py-1 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  No courses available yet. Create your first course!
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
