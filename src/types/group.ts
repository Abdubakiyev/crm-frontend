// 🧑‍💻 User (asosiy foydalanuvchi)
export interface User {
    id: string;
    email: string;
    phone: string;
    password: string;
    firstName: string;
    lastName: string;
    isDeleted: boolean;
    createdAt: string;
    birthDay: string;
    father: string;
    image: string;
  }
  
  // 👨‍🏫 Teacher (Staff modeli bilan bir xil)
  export interface Teacher {
    id: string;
    userId: string;
    role: "TEACHER";
    isDeleted: boolean;
    user: User;
  }
  
  // 🎓 Course
  export interface Course {
    id: string;
    name: string;
    price: number;
    published: boolean;
    durationMont: number;
    weekDays: number[];
    durationMinut: number;
    image: string;
    isDeleted: boolean;
  }
  
  // 🏫 Room (rom)
  export interface Room {
    id: string;
    name: string;
    romNumber: number;
    pleaces: number;
    isOpen: boolean;
    isDeleted: boolean;
  }
  
  // 👨‍🎓 StudentGroup (guruhdagi talaba)
  export interface StudentGroup {
    id: string;
    studentId: string;
    groupId: string;
    isDeleted: boolean;
  }
  
  // 🧠 Group (asosiy model)
  export interface Group {
    id: string;
    name: string;
    teacherId: string;
    courseId: string;
    romId: string;
    inActive: boolean;
    isEnd: boolean;
    isStart: boolean;
    startDate: string;
    isDeleted: boolean;
  
    course: Course;
    teacher: Teacher;
    rom: Room;
    students: StudentGroup[];
  }
  