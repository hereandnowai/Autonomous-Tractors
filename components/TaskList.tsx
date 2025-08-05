
import React from 'react';
import type { Task, Field, Tractor } from '../types';
import { TaskStatus } from '../types';
import { CpuChipIcon, CheckCircleIcon } from '../constants';

interface TaskListProps {
  tasks: Task[];
  fields: Field[];
  tractors: Tractor[];
  onOptimizeTask: (task: Task) => void;
}

const statusStyles: Record<TaskStatus, { text: string; bg: string }> = {
    [TaskStatus.Completed]: { text: 'text-green-400', bg: 'bg-green-500/10' },
    [TaskStatus.InProgress]: { text: 'text-blue-400', bg: 'bg-blue-500/10' },
    [TaskStatus.Queued]: { text: 'text-gray-400', bg: 'bg-gray-500/10' },
    [TaskStatus.Paused]: { text: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    [TaskStatus.Error]: { text: 'text-red-400', bg: 'bg-red-500/10' },
};


export const TaskList: React.FC<TaskListProps> = ({ tasks, fields, tractors, onOptimizeTask }) => {
    if (tasks.length === 0) {
        return <div className="bg-[#003535]/70 p-4 rounded-lg text-center text-gray-400">No tasks scheduled.</div>
    }

    return (
        <div className="space-y-3">
            {tasks.sort((a,b) => a.scheduledAt.getTime() - b.scheduledAt.getTime()).map(task => {
                const field = fields.find(f => f.id === task.fieldId);
                const assignedTractor = tractors.find(t => t.currentTaskId === task.id);
                const styles = statusStyles[task.status];
                return (
                    <div key={task.id} className={`${styles.bg} p-3 rounded-lg`}>
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-white">{task.type} on {field?.name || 'Unknown Field'}</p>
                                <p className={`text-xs font-semibold ${styles.text}`}>{task.status}</p>
                            </div>
                            {task.status !== TaskStatus.Completed && (
                                <button 
                                    onClick={() => onOptimizeTask(task)}
                                    className="flex items-center gap-1 text-xs text-[#FFDF00] hover:text-yellow-300 transition-colors"
                                >
                                    <CpuChipIcon className="h-4 w-4" />
                                    Optimize
                                </button>
                            )}
                             {task.status === TaskStatus.Completed && (
                                <CheckCircleIcon className="h-6 w-6 text-green-400" />
                            )}
                        </div>
                        {task.status === TaskStatus.InProgress && (
                            <div className="mt-2">
                                <div className="flex justify-between text-xs text-gray-300 mb-1">
                                    <span>{assignedTractor?.name || 'Assigning...'}</span>
                                    <span>{task.progress.toFixed(0)}%</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-1.5">
                                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${task.progress}%` }}></div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
