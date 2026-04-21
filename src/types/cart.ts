export interface CartItemWithCourse {
  id: number;
  moodleCourseId: number;
  title: string;
  price: number;
  addedAt: string;
}

export interface CartResponse {
  success: boolean;
  message: string;
  total?: number;
  items?: CartItemWithCourse[];
}
