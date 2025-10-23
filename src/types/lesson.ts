export interface Lesson {
  id: string;
  groupId: string;
  teacherId: string;
  lessonNumber: number;
  startDate: string;
  endDate: string;
  isDeleted: boolean;

  teacher: {
    id: string;
    userId: string;
    role: string;
    isDeleted: boolean;
    user: {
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
    };
  };

  group: {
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
  };

  Attendentionals: {
    id: string;
    lessonId: string;
    studentId: string;
    kelganVaqti: string;
    kelgan: boolean;
    isDeleted: boolean;
  }[];
}
