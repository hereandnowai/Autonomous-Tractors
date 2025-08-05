
import React from 'react';
import type { Tractor, Field } from '../types';
import { TractorIcon } from '../constants';
import { TractorStatus } from '../types';

interface MapViewProps {
  tractors: Tractor[];
  fields: Field[];
}

const statusColors: Record<string, string> = {
    [TractorStatus.Idle]: 'text-green-400',
    [TractorStatus.Plowing]: 'text-yellow-400',
    [TractorStatus.Seeding]: 'text-blue-400',
    [TractorStatus.Spraying]: 'text-purple-400',
    [TractorStatus.Charging]: 'text-[#FFDF00]',
    [TractorStatus.Maintenance]: 'text-red-400',
};

export const MapView: React.FC<MapViewProps> = ({ tractors, fields }) => {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#003535]/50 rounded-lg p-2 overflow-hidden border border-gray-600 shadow-inner">
      <div className="relative w-full h-full bg-green-900/30">
        {/* Fields */}
        {fields.map(field => (
          <div
            key={field.id}
            className="absolute border-2 border-dashed border-yellow-300/30"
            style={{
              left: `${field.bounds.x}%`,
              top: `${field.bounds.y}%`,
              width: `${field.bounds.width}%`,
              height: `${field.bounds.height}%`,
            }}
          >
            <span className="absolute -top-6 left-0 text-xs text-yellow-300/70 font-semibold">{field.name}</span>
          </div>
        ))}
        
        {/* Charging Station */}
        <div className="absolute" style={{ left: '5%', top: '88%' }}>
            <div className="flex items-center gap-2">
                <div className="h-6 w-6 bg-gray-700 rounded flex items-center justify-center">
                    <span className="text-[#FFDF00] font-bold text-lg">C</span>
                </div>
                <span className="text-xs text-gray-400">Charging Bay</span>
            </div>
        </div>


        {/* Tractors */}
        {tractors.map(tractor => (
          <div
            key={tractor.id}
            className="absolute transition-all duration-1000 ease-linear transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${tractor.location.x}%`,
              top: `${tractor.location.y}%`,
            }}
          >
            <div className="relative group">
                <TractorIcon className={`w-6 h-6 ${statusColors[tractor.status] || 'text-gray-400'} transition-colors`} />
                <div className="absolute bottom-full mb-2 w-max left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {tractor.name} ({tractor.status})
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
