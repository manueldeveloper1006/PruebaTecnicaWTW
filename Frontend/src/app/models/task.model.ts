export interface Task {
  id: number;
  title: string;
  status: string;
  createdAt: Date;
  userId: number;
  userName?: string;
  metadata?: string;
}

export interface CreateTask {
  title: string;
  userId: number;
  metadata?: string;
}
