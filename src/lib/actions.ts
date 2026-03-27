
'use server';

import { AuthUser, Teacher, RegisterAndProfileInput } from './types';

// Mock DB Simulation
// In a real app, these would interact with a database
let mockUsers: AuthUser[] = [
  { id: '1', email: 'admin@eduhub.pro', first_name: 'System', last_name: 'Admin' }
];
let mockTeachers: Teacher[] = [];

export async function loginUser(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Simulate verification
  const user = mockUsers.find(u => u.email === email);
  if (!user) return { error: 'User not found' };

  // Generate mock token
  const token = `mock-jwt-token-${user.id}-${Date.now()}`;
  return { success: true, user: { ...user, token } };
}

export async function createTeacherProfile(input: RegisterAndProfileInput) {
  // Simulate transactional POST API for both tables
  const userId = Math.random().toString(36).substring(7);
  const teacherId = Math.random().toString(36).substring(7);

  const newUser: AuthUser = {
    id: userId,
    email: input.email,
    first_name: input.first_name,
    last_name: input.last_name,
  };

  const newTeacher: Teacher = {
    id: teacherId,
    user_id: userId,
    university_name: input.university_name,
    gender: input.gender,
    year_joined: input.year_joined,
    teaching_philosophy: input.teaching_philosophy,
    user: newUser
  };

  // Logic: "push data into both tables maintaining their relationships"
  mockUsers.push(newUser);
  mockTeachers.push(newTeacher);

  // Return success with token
  const token = `mock-jwt-token-${userId}-${Date.now()}`;
  return { success: true, user: { ...newUser, token }, teacher: newTeacher };
}

export async function getTeachers(): Promise<Teacher[]> {
  // Simulate join between auth_user and teachers
  return mockTeachers;
}
