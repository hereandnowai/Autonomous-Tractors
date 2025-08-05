
export enum TractorStatus {
  Idle = 'Idle',
  Plowing = 'Plowing',
  Seeding = 'Seeding',
  Spraying = 'Spraying',
  Charging = 'Charging',
  Maintenance = 'Maintenance',
}

export enum TaskType {
  Plowing = 'Plowing',
  Seeding = 'Seeding',
  Spraying = 'Spraying',
}

export enum TaskStatus {
  Queued = 'Queued',
  InProgress = 'In Progress',
  Paused = 'Paused',
  Completed = 'Completed',
  Error = 'Error',
}

export interface Tractor {
  id: number;
  name: string;
  status: TractorStatus | TaskType;
  batteryLevel: number;
  location: { x: number; y: number };
  currentTaskId: number | null;
}

export interface Task {
  id: number;
  tractorId: number | null;
  fieldId: number;
  type: TaskType;
  status: TaskStatus;
  progress: number;
  scheduledAt: Date;
}

export interface Field {
  id: number;
  name: string;
  bounds: { x: number; y: number; width: number; height: number };
  crop: string;
}

export interface PathPoint {
    x: number;
    y: number;
}
