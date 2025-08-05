
import React, { useState } from 'react';
import type { Tractor, Field, Task } from '../types';
import { TaskType } from '../types';
import { XCircleIcon } from '../constants';

interface TaskSchedulerProps {
  tractors: Tractor[];
  fields: Field[];
  onClose: () => void;
  onAddTask: (task: Omit<Task, 'id' | 'status' | 'progress'>) => void;
}

export const TaskScheduler: React.FC<TaskSchedulerProps> = ({ tractors, fields, onClose, onAddTask }) => {
  const [fieldId, setFieldId] = useState<string>(fields[0]?.id.toString() || '');
  const [taskType, setTaskType] = useState<TaskType>(TaskType.Plowing);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldId) {
      alert('Please select a field.');
      return;
    }
    onAddTask({
      tractorId: null, // Tractor is assigned automatically from idle pool
      fieldId: parseInt(fieldId),
      type: taskType,
      scheduledAt: new Date(),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-30 flex items-center justify-center p-4">
      <div className="bg-[#003535] rounded-lg shadow-2xl p-6 w-full max-w-md relative border border-gray-600">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <XCircleIcon className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4 text-white">Schedule a New Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="taskType" className="block text-sm font-medium text-gray-300">Task Type</label>
            <select
              id="taskType"
              value={taskType}
              onChange={(e) => setTaskType(e.target.value as TaskType)}
              className="mt-1 block w-full rounded-md bg-[#002f2f] border-[#005050] text-white focus:border-[#FFDF00] focus:ring-[#FFDF00]"
            >
              {Object.values(TaskType).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="fieldId" className="block text-sm font-medium text-gray-300">Field</label>
            <select
              id="fieldId"
              value={fieldId}
              onChange={(e) => setFieldId(e.target.value)}
              className="mt-1 block w-full rounded-md bg-[#002f2f] border-[#005050] text-white focus:border-[#FFDF00] focus:ring-[#FFDF00]"
            >
              <option value="" disabled>Select a field</option>
              {fields.map(field => (
                <option key={field.id} value={field.id}>{field.name} ({field.crop})</option>
              ))}
            </select>
          </div>
          <div className="pt-2 flex justify-end gap-3">
            <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-gray-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-[#003535]"
            >
                Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#FFDF00] px-4 py-2 text-sm font-medium text-[#004040] shadow-sm hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:ring-offset-2 focus:ring-offset-[#003535]"
            >
              Schedule Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
