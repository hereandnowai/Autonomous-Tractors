
import React from 'react';
import { TractorCard } from './TractorCard';
import { MapView } from './MapView';
import { TaskList } from './TaskList';
import type { Tractor, Task, Field } from '../types';

interface DashboardProps {
  tractors: Tractor[];
  tasks: Task[];
  fields: Field[];
  onOptimizeTask: (task: Task) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ tractors, tasks, fields, onOptimizeTask }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Tractor Fleet & Task List */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-300 mb-4">Tractor Fleet</h2>
          <div className="space-y-4">
            {tractors.map(tractor => (
              <TractorCard key={tractor.id} tractor={tractor} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-300 mb-4">Task Queue</h2>
          <TaskList tasks={tasks} fields={fields} tractors={tractors} onOptimizeTask={onOptimizeTask} />
        </section>
      </div>

      {/* Right Column: Map View */}
      <div className="lg:col-span-2">
         <h2 className="text-xl font-semibold text-gray-300 mb-4">Farm Overview</h2>
        <MapView tractors={tractors} fields={fields} />
      </div>
    </div>
  );
};
