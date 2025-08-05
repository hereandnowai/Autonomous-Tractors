
import React from 'react';
import type { Tractor } from '../types';
import { TractorStatus } from '../types';
import { BoltIcon, WrenchScrewdriverIcon, TractorIcon } from '../constants';

interface TractorCardProps {
  tractor: Tractor;
}

const statusStyles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    [TractorStatus.Idle]: { bg: 'bg-green-500/10', text: 'text-green-400', icon: <TractorIcon className="h-5 w-5"/> },
    [TractorStatus.Plowing]: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', icon: <TractorIcon className="h-5 w-5"/> },
    [TractorStatus.Seeding]: { bg: 'bg-blue-500/10', text: 'text-blue-400', icon: <TractorIcon className="h-5 w-5"/> },
    [TractorStatus.Spraying]: { bg: 'bg-purple-500/10', text: 'text-purple-400', icon: <TractorIcon className="h-5 w-5"/> },
    [TractorStatus.Charging]: { bg: 'bg-[#FFDF00]/10', text: 'text-[#FFDF00]', icon: <BoltIcon className="h-5 w-5"/> },
    [TractorStatus.Maintenance]: { bg: 'bg-red-500/10', text: 'text-red-400', icon: <WrenchScrewdriverIcon className="h-5 w-5"/> },
};

export const TractorCard: React.FC<TractorCardProps> = ({ tractor }) => {
  const style = statusStyles[tractor.status] || statusStyles[TractorStatus.Idle];

  const batteryColor = tractor.batteryLevel > 50 ? 'bg-green-500' : tractor.batteryLevel > 20 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className={`bg-[#003535]/70 p-4 rounded-lg shadow-lg border-l-4 ${style.bg.replace('bg-', 'border-').replace('/10', '')} transition-all duration-300 hover:shadow-[#FFDF00]/10`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-white">{tractor.name}</h3>
          <div className={`inline-flex items-center gap-2 mt-1 px-2 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
             {style.icon}
            <span>{tractor.status}</span>
          </div>
        </div>
        <div className="text-right">
            <div className="flex items-center gap-2">
                <BoltIcon className={`h-4 w-4 ${tractor.batteryLevel > 20 ? 'text-green-400' : 'text-red-500'}`} />
                <span className="text-sm text-gray-300">{tractor.batteryLevel.toFixed(0)}%</span>
            </div>
            <div className="w-20 h-2 bg-gray-700 rounded-full mt-1 overflow-hidden">
                <div className={`${batteryColor} h-full rounded-full`} style={{ width: `${tractor.batteryLevel}%` }}></div>
            </div>
        </div>
      </div>
      <div className="mt-4 text-sm text-gray-400">
        <p>Location: (X: {tractor.location.x.toFixed(0)}, Y: {tractor.location.y.toFixed(0)})</p>
        <p>Task ID: {tractor.currentTaskId || 'N/A'}</p>
      </div>
    </div>
  );
};
