
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { TaskScheduler } from './components/TaskScheduler';
import { PathOptimizer } from './components/PathOptimizer';
import { INITIAL_TRACTORS, INITIAL_TASKS, INITIAL_FIELDS, TRACTOR_SPEED } from './constants';
import type { Tractor, Task, Field } from './types';
import { TaskStatus, TractorStatus } from './types';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [tractors, setTractors] = useState<Tractor[]>(INITIAL_TRACTORS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [fields] = useState<Field[]>(INITIAL_FIELDS);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [optimizingTask, setOptimizingTask] = useState<Task | null>(null);

  const handleAddTask = (newTask: Omit<Task, 'id' | 'status' | 'progress'>) => {
    setTasks(prevTasks => {
      const newId = prevTasks.length > 0 ? Math.max(...prevTasks.map(t => t.id)) + 1 : 1;
      const createdTask: Task = { ...newTask, id: newId, status: TaskStatus.Queued, progress: 0 };
      return [...prevTasks, createdTask];
    });
    setIsSchedulerOpen(false);
  };

  const updateTaskStatus = useCallback((taskId: number, status: TaskStatus, progress?: number) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === taskId 
        ? { ...task, status, progress: progress !== undefined ? progress : task.progress } 
        : task
    ));
  }, []);

  // Effect to assign queued tasks to idle tractors
  useEffect(() => {
    const idleTractor = tractors.find(t => t.status === TractorStatus.Idle);
    const queuedTask = tasks.find(t => t.status === TaskStatus.Queued);

    if (idleTractor && queuedTask) {
      setTractors(prevTractors =>
        prevTractors.map(t =>
          t.id === idleTractor.id
            ? { ...t, status: queuedTask.type, currentTaskId: queuedTask.id }
            : t
        )
      );
      updateTaskStatus(queuedTask.id, TaskStatus.InProgress);
    }
  }, [tractors, tasks, updateTaskStatus]);


  useEffect(() => {
    const simulationInterval = setInterval(() => {
      setTractors(prevTractors => 
        prevTractors.map(tractor => {
          // Task progression logic
          if (tractor.status !== TractorStatus.Idle && tractor.status !== TractorStatus.Charging && tractor.status !== TractorStatus.Maintenance && tractor.currentTaskId) {
            const task = tasks.find(t => t.id === tractor.currentTaskId);
            if (!task) return tractor;

            const field = fields.find(f => f.id === task.fieldId);
            if (!field) return tractor;

            // Simulate movement
            const newLocation = {
              x: Math.max(field.bounds.x, Math.min(field.bounds.x + field.bounds.width, tractor.location.x + (Math.random() - 0.5) * TRACTOR_SPEED)),
              y: Math.max(field.bounds.y, Math.min(field.bounds.y + field.bounds.height, tractor.location.y + (Math.random() - 0.5) * TRACTOR_SPEED)),
            };

            // Simulate progress and battery drain
            const newProgress = Math.min((task.progress || 0) + 1, 100);
            const newBattery = Math.max(0, tractor.batteryLevel - 0.1);

            if (newProgress >= 100) {
              updateTaskStatus(task.id, TaskStatus.Completed, 100);
              return { ...tractor, status: TractorStatus.Idle, currentTaskId: null, location: newLocation, batteryLevel: newBattery };
            }

            if(newBattery <= 0) {
               updateTaskStatus(task.id, TaskStatus.Paused);
               return { ...tractor, status: TractorStatus.Charging, location: {x: 10, y: 90}, batteryLevel: 0 };
            }

            updateTaskStatus(task.id, TaskStatus.InProgress, newProgress);
            return { ...tractor, location: newLocation, batteryLevel: newBattery };
          }
          
          // Charging logic
          if(tractor.status === TractorStatus.Charging) {
              const newBattery = Math.min(100, tractor.batteryLevel + 2);
              if (newBattery >= 100) {
                  // If there was a task this tractor was doing, requeue it.
                  if (tractor.currentTaskId) {
                      updateTaskStatus(tractor.currentTaskId, TaskStatus.Queued);
                  }
                  // Now the tractor is idle, free, and fully charged.
                  return {...tractor, batteryLevel: 100, status: TractorStatus.Idle, currentTaskId: null };
              }
              return {...tractor, batteryLevel: newBattery};
          }

          return tractor;
        })
      );
    }, 2000);

    return () => clearInterval(simulationInterval);
  }, [tasks, fields, updateTaskStatus]);


  return (
    <div className="min-h-screen bg-[#004040] text-white flex flex-col">
      <Header onScheduleTask={() => setIsSchedulerOpen(true)} />
      <main className="p-4 sm:p-6 lg:p-8 flex-grow">
        <Dashboard 
          tractors={tractors} 
          tasks={tasks} 
          fields={fields} 
          onOptimizeTask={setOptimizingTask}
        />
      </main>
      {isSchedulerOpen && (
        <TaskScheduler
          tractors={tractors.filter(t => t.status === TractorStatus.Idle)}
          fields={fields}
          onClose={() => setIsSchedulerOpen(false)}
          onAddTask={handleAddTask}
        />
      )}
      {optimizingTask && (
        <PathOptimizer
          task={optimizingTask}
          field={fields.find(f => f.id === optimizingTask.fieldId)!}
          onClose={() => setOptimizingTask(null)}
        />
      )}
      <Footer />
    </div>
  );
};

export default App;
