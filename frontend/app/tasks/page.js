'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const router = useRouter();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem('auth-token');
        if (!token) {
          router.push('/signin');
          return;
        }

        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
          router.push('/signin');
          return;
        }

        const response = await fetch(`/api/${user.id}/tasks`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setTasks(data);
        } else if (response.status === 401) {
          // Token expired or invalid, redirect to sign in
          localStorage.removeItem('auth-token');
          localStorage.removeItem('user');
          router.push('/signin');
        } else {
          setError('Failed to load tasks');
        }
      } catch (err) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [router]);

  useEffect(() => {
    // Apply filter whenever tasks or filter changes
    switch (filter) {
      case 'completed':
        setFilteredTasks(tasks.filter(task => task.completed));
        break;
      case 'pending':
        setFilteredTasks(tasks.filter(task => !task.completed));
        break;
      default:
        setFilteredTasks(tasks);
    }
  }, [tasks, filter]);

  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const token = localStorage.getItem('auth-token');
      const user = JSON.parse(localStorage.getItem('user'));

      const response = await fetch(`/api/${user.id}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        // Refresh the task list
        setTasks(tasks.filter(task => task.id !== taskId));
      } else if (response.status === 401) {
        // Token expired or invalid, redirect to sign in
        localStorage.removeItem('auth-token');
        localStorage.removeItem('user');
        router.push('/signin');
      } else {
        alert('Failed to delete task');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    }
  };

  const handleToggleComplete = async (taskId, currentStatus) => {
    try {
      const token = localStorage.getItem('auth-token');
      const user = JSON.parse(localStorage.getItem('user'));

      const response = await fetch(`/api/${user.id}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: !currentStatus
        }),
      });

      if (response.ok) {
        // Update the task in the list
        setTasks(tasks.map(task => 
          task.id === taskId ? { ...task, completed: !currentStatus } : task
        ));
      } else if (response.status === 401) {
        // Token expired or invalid, redirect to sign in
        localStorage.removeItem('auth-token');
        localStorage.removeItem('user');
        router.push('/signin');
      } else {
        alert('Failed to update task');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user');
    router.push('/signin');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Todo App</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {JSON.parse(localStorage.getItem('user'))?.email}
              </span>
              <button
                onClick={handleLogout}
                className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between mb-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                My Tasks
              </h2>
            </div>
            <div className="mt-5 flex lg:mt-0 lg:ml-4 space-x-3">
              {/* Filter buttons */}
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`px-3 py-2 text-xs font-medium ${
                    filter === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } border border-gray-200 rounded-l-lg`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('pending')}
                  className={`px-3 py-2 text-xs font-medium ${
                    filter === 'pending'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } border-t border-b border-r border-gray-200`}
                >
                  Pending
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-2 text-xs font-medium ${
                    filter === 'completed'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } border border-gray-200 rounded-r-lg`}
                >
                  Completed
                </button>
              </div>
              <Link
                href="/tasks/new"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Add Task
              </Link>
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4 mt-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          <div className="mt-8 bg-white overflow-hidden shadow rounded-lg">
            <ul className="divide-y divide-gray-200">
              {filteredTasks.length === 0 ? (
                <li className="px-6 py-4 text-center">
                  <p className="text-gray-500">
                    {filter === 'all' && 'No tasks yet.'}
                    {filter === 'pending' && 'No pending tasks.'}
                    {filter === 'completed' && 'No completed tasks.'}
                    {tasks.length > 0 && filter !== 'all' && (
                      <span>Change filters to see other tasks.</span>
                    )}
                    {tasks.length === 0 && (
                      <span><Link href="/tasks/new" className="text-indigo-600 hover:text-indigo-900">Create your first task</Link>.</span>
                    )}
                  </p>
                </li>
              ) : (
                filteredTasks.map((task) => (
                  <li key={task.id} className="px-6 py-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleComplete(task.id, task.completed)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                      />
                      <div className="ml-3 flex-1 min-w-0">
                        <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {task.title}
                        </p>
                        {task.description && (
                          <p className={`text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-500'}`}>
                            {task.description}
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          href={`/tasks/${task.id}`}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}