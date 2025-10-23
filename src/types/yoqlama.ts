export interface User {
    id: string;
    email: string;
    phone: string;
    password: string;
    firstName: string;
    lastName: string;
    father: string;
    image?: string;
    birthDay: string;
    isDeleted: boolean;
    createdAt: string;
  }
  
  export interface Student {
    id: string;
    userId: string;
    role: "STUDENT";
    isDeleted: boolean;
    user: User;
  }
  
  export interface Lesson {
    id: string;
    groupId: string;
    teacherId: string;
    lessonNumber: number;
    startDate: string;
    endDate: string;
    isDeleted: boolean;
  }
  
  export interface Attendance {
    id: string;
    lessonId: string;
    studentId: string;
    kelganVaqti: string;
    kelgan: boolean;
    isDeleted: boolean;
    student: Student;
    lesson: Lesson;
  }
  