
import React from 'react';
import { PlusIcon, TractorIcon } from '../constants';

interface HeaderProps {
  onScheduleTask: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onScheduleTask }) => {
  return (
    <header className="bg-[#003535]/80 backdrop-blur-sm sticky top-0 z-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
             <TractorIcon className="h-8 w-8 text-[#FFDF00]" />
             <span className="text-xl font-bold text-white">Autonomous Tractors</span>
          </div>
          <div className="flex items-center">
            <button
              onClick={onScheduleTask}
              className="flex items-center gap-2 rounded-md bg-[#FFDF00] px-4 py-2 text-sm font-medium text-[#004040] shadow-sm hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:ring-offset-2 focus:ring-offset-[#004040] transition-colors"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Schedule Task</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};