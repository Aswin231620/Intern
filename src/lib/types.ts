
export interface AuthUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  password?: string;
  token?: string;
}

export interface Teacher {
  id: string;
  user_id: string;
  university_name: string;
  gender: 'male' | 'female' | 'other';
  year_joined: number;
  teaching_philosophy?: string;
  user?: AuthUser;
}

export interface RegisterAndProfileInput {
  email: string;
  first_name: string;
  last_name: string;
  password?: string;
  university_name: string;
  gender: 'male' | 'female' | 'other';
  year_joined: number;
  teaching_philosophy?: string;
}
