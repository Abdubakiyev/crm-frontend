export interface User {
  id: string;
  email: string;
  phone: string;
  password: string;
  firstName: string;
  lastName: string;
  isDeleted: boolean;
  createdAt: string; // ISO formatdagi sana
  birthDay: string; // ISO formatdagi sana
  father: string;
  image: string;
}

export interface Staff {
  id: string;
  userId: string;
  role: "ADMIN" | "TEACHER" | "STUDENT" | "MANAGER"; // rollar
  isDeleted: boolean;
  user: User;
}
