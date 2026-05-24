import { useEffect, useState } from 'react';
import { courseAPI, userAPI, authAPI } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      try {
        // In a real app, you would get the token from storage
        // For now, we'll simulate having a token
        const mockToken = 'mock-jwt-token';
        
        // Get user profile
        const profile = await authAPI.getProfile(mockToken);
        setUser(profile);
        
        // Get all courses
        const courseList = await courseAPI.getAllCourses();
        setCourses(courseList);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard data');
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
          <div className="mt-4 text-right">
            <button 
              onClick={() => router.push('/auth/login')}
              className="text-indigo-600 hover:text-indigo-500 underline"
            >
              Go to Login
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
                  <a href="/admin" className="px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50">
                    Admin
                  </a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <button type="button" className="bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                  <span className="sr-only">View notifications</span>
                  <!-- Heroicon name: outline/bell -->
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.102V11a2.002 2.002 0 10-4 0v3.102a2.032 2.032 0 01-.595-1.405H5l1.405 1.405A2.032 2.032 0 015 17.102V19a2.002 2.002 0 002 2h10a2.002 2.002 0 002-2v-1.898z" />
                  </svg>
                </button>

                {/* Profile dropdown */}
                <div className="ml-3 relative">
                  <div>
                    <button type="button" className="max-w-xs bg-white flex text-left space-x-3 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-200">
                      <span className="sr-only">Open user menu</span>
                      <img className="h-8 w-8 rounded-full" src="https://via.placeholder.com/40" alt="" />
                      <div className="mt-1 flex space-x-1 text-left">
                        <div className="space-y-1 font-medium text-gray-900">
                          <div>{user?.username || 'User'}</div>
                          <div className="text-sm text-gray-500">{user?.role || ''}</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96">
              <div className="flex items-center justify-between h-full">
                <div className="px-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Welcome to LMS Dashboard
                  </div>
                  <p className="mt-3 max-w-xl text-gray-500">
                    Here you can manage your courses, track your progress, and access learning materials.
                  </p>
                  {user?.role === 'ADMIN' && (
                    <div className="mt-5">
                      <a 
                        href="/admin" 
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent text-sm font-medium rounded-md text-white hover:bg-indigo-700 hover:bg-indigo-600"
                      >
                        Admin Panel
                      </a>
                    </div>
                  )}
                </div>
                <div className="hidden sm:block">
                  <img className="h-64 w-64" src="https://via.placeholder.com/200x150" alt="Illustration" />
                </div>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-500">
                    Total Courses
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {courses.length}
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <div className="w-0 flex-1 bg-indigo-500 h-0.5"></div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-500">
                    Enrolled Students
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    0
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <div className="w-0 flex-1 bg-indigo-500 h-0.5"></div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-500">
                    Completed Lessons
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    0
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <div className="w-0 flex-1 bg-indigo-500 h-0.5"></div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-500">
                    Active Users
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    1
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <div className="w-0 flex-1 bg-indigo-500 h-0.5"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Courses */}
          <div className="mt-10">
            <h2 className="sr-only">Recent Courses</h2>
            <div className="space-y-6">
              {courses.length > 0 ? (
                courses.map((course) => (
                  <div key={course.id} className="bg-white overflow-hidden shadow rounded-lg">
                    <a href={`/courses/${course.id}`} className="block">
                      <div className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">
                              {course.title}
                            </h3>
                            <p className="mt-1 max-w-2xl text-sm text-gray-500">
                              {course.description.substring(0, 100)}{course.description.length > 100 ? '...' : ''}
                            </p>
                          </div>
                          <div className="ml-4 flex-shrink-0 flex">
                            <span className="px-2 py-0.5 leading-5 text-xs font-semibold bg-indigo-100 text-indigo-800 rounded-full">
                              {course.createdBy?.role || ''}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center">
                          By: {course.createdBy?.username || 'Unknown'} | 
                          {new Date(course.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </a>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center">
                  <p className="text-gray-500">
                    No courses available yet. Be the first to create a course!
                  </p>
                  {user?.role === 'INSTRUCTOR' || user?.role === 'ADMIN' ? (
                    <div className="mt-4">
                      <a 
                        href="/admin/courses" 
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent text-sm font-medium rounded-md text-white hover:bg-indigo-700 hover:bg-indigo-600"
                      >
                        Create First Course
                      </a>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
