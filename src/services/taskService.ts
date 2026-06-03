import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Task, TaskStatus, Priority } from '@/types';

const TASKS_COLLECTION = 'tasks';

/**
 * Create a new task
 */
export const createTask = async (
  taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> => {
  const now = new Date().toISOString();
  const docRef = await addDoc(collection(db, TASKS_COLLECTION), {
    ...taskData,
    createdAt: now,
    updatedAt: now,
  });
  return docRef.id;
};

/**
 * Update an existing task
 */
export const updateTask = async (taskId: string, updates: Partial<Task>): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await updateDoc(taskRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
};

/**
 * Delete a task
 */
export const deleteTask = async (taskId: string): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await deleteDoc(taskRef);
};

/**
 * Mark task as completed
 */
export const completeTask = async (taskId: string): Promise<void> => {
  await updateTask(taskId, { status: 'completed' });
};

/**
 * Mark task as pending (undo complete)
 */
export const uncompleteTask = async (taskId: string): Promise<void> => {
  await updateTask(taskId, { status: 'pending' });
};

/**
 * Subscribe to user's tasks with real-time updates
 */
export const subscribeToTasks = (
  userId: string,
  callback: (tasks: Task[]) => void,
  filters?: {
    status?: TaskStatus | 'all';
    priority?: Priority | 'all';
    category?: string | 'all';
  }
): (() => void) => {
  const constraints: QueryConstraint[] = [
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
  ];

  // Apply filters
  if (filters?.status && filters.status !== 'all') {
    constraints.push(where('status', '==', filters.status));
  }
  if (filters?.priority && filters.priority !== 'all') {
    constraints.push(where('priority', '==', filters.priority));
  }
  if (filters?.category && filters.category !== 'all') {
    constraints.push(where('category', '==', filters.category));
  }

  const q = query(collection(db, TASKS_COLLECTION), ...constraints);

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const tasks: Task[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Task[];
    callback(tasks);
  });

  return unsubscribe;
};

/**
 * Get unique categories from user's tasks
 */
export const subscribeToCategories = (
  userId: string,
  callback: (categories: string[]) => void
): (() => void) => {
  const q = query(collection(db, TASKS_COLLECTION), where('userId', '==', userId));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const categoriesSet = new Set<string>();
    snapshot.docs.forEach((doc) => {
      const task = doc.data() as Task;
      if (task.category) {
        categoriesSet.add(task.category);
      }
    });
    callback(Array.from(categoriesSet).sort());
  });

  return unsubscribe;
};
