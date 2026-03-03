'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MOCK_USERS, User } from './mock-data';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  enrollCourse: (courseId: string) => void;
  completeQuiz: (quizId: string, score: number) => void;
  isEnrolled: (courseId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (foundUser) {
      // Auto-enroll in free course (id: '0') if not already enrolled
      const userWithFreeCourse = {
        ...foundUser,
        enrolledCourses: foundUser.enrolledCourses.includes('0') 
          ? foundUser.enrolledCourses 
          : ['0', ...foundUser.enrolledCourses]
      };
      setUser(userWithFreeCourse);
      localStorage.setItem('user', JSON.stringify(userWithFreeCourse));
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if email already exists
    if (MOCK_USERS.some(u => u.email === email)) {
      return false;
    }

    // Create new user with auto-enrollment in free course
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      name,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      enrolledCourses: ['0'], // Auto-enroll in free course
      completedQuizzes: {},
    };

    // In a real app, this would be saved to a database
    MOCK_USERS.push(newUser);
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const enrollCourse = (courseId: string) => {
    if (user && !user.enrolledCourses.includes(courseId)) {
      const updatedUser = {
        ...user,
        enrolledCourses: [...user.enrolledCourses, courseId],
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const completeQuiz = (quizId: string, score: number) => {
    if (user) {
      const updatedUser = {
        ...user,
        completedQuizzes: {
          ...user.completedQuizzes,
          [quizId]: score,
        },
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const isEnrolled = (courseId: string): boolean => {
    return user?.enrolledCourses.includes(courseId) ?? false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        enrollCourse,
        completeQuiz,
        isEnrolled,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
