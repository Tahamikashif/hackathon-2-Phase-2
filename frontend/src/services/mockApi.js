// Mock API service for authentication
// This simulates the backend API responses when the real backend is not available

// Simple in-memory storage for mock data
let mockUsers = [];
let mockTasks = [];

// Helper function to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Mock API endpoints
export const mockApi = {
  // Authentication endpoints
  async login(credentials) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Find user in mock data
    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (user && user.password === credentials.password) {
      // Return success response
      return {
        access_token: `mock_token_${generateId()}`,
        token_type: "bearer",
        user: {
          id: user.id,
          email: user.email
        }
      };
    } else {
      // Return error response
      throw new Error("Invalid email or password");
    }
  },

  async register(userData) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error("User with this email already exists");
    }
    
    // Create new user
    const newUser = {
      id: generateId(),
      email: userData.email,
      password: userData.password, // In a real app, this would be hashed
      createdAt: new Date().toISOString()
    };
    
    mockUsers.push(newUser);
    
    // Return success response
    return {
      access_token: `mock_token_${generateId()}`,
      token_type: "bearer",
      message: "User created successfully",
      user: {
        id: newUser.id,
        email: newUser.email
      }
    };
  },

  // Tasks endpoints
  async getTasks(userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Return tasks for the user
    return mockTasks.filter(task => task.userId === userId);
  },

  async createTask(userId, taskData) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newTask = {
      id: generateId(),
      userId,
      title: taskData.title,
      description: taskData.description || "",
      completed: taskData.completed || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockTasks.push(newTask);
    
    return newTask;
  },

  async updateTask(userId, taskId, taskData) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const taskIndex = mockTasks.findIndex(t => t.id === taskId && t.userId === userId);
    
    if (taskIndex === -1) {
      throw new Error("Task not found");
    }
    
    mockTasks[taskIndex] = {
      ...mockTasks[taskIndex],
      ...taskData,
      updatedAt: new Date().toISOString()
    };
    
    return mockTasks[taskIndex];
  },

  async deleteTask(userId, taskId) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const taskIndex = mockTasks.findIndex(t => t.id === taskId && t.userId === userId);
    
    if (taskIndex === -1) {
      throw new Error("Task not found");
    }
    
    mockTasks.splice(taskIndex, 1);
    
    return { message: "Task deleted successfully" };
  }
};