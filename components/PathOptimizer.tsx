
import React, { useState, useEffect } from 'react';
import type { Task, Field, PathPoint } from '../types';
import { XCircleIcon } from '../constants';
import { optimizePath } from '../services/geminiService';

interface PathOptimizerProps {
  task: Task;
  field: Field;
  onClose: () => void;
}

const PathSVG: React.FC<{ path: PathPoint[], width: number, height: number, className?: string }> = ({ path, width, height, className }) => {
    if (path.length === 0) return null;
    const d = path.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    return (
        <svg viewBox={`0 0 ${width} ${height}`} className={`w-full h-full ${className}`}>
            <path d={d} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

const generateStandardPath = (width: number, height: number): PathPoint[] => {
    const path: PathPoint[] = [];
    const step = 20;
    for (let y = step / 2; y < height; y += step) {
        if (Math.round(y / step) % 2 !== 0) {
            path.push({ x: width - step / 2, y });
            path.push({ x: step / 2, y });
        } else {
            path.push({ x: step / 2, y });
            path.push({ x: width - step / 2, y });
        }
    }
    return path;
};

export const PathOptimizer: React.FC<PathOptimizerProps> = ({ task, field, onClose }) => {
  const [optimizedPath, setOptimizedPath] = useState<PathPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const standardPath = generateStandardPath(field.bounds.width, field.bounds.height);

  useEffect(() => {
    const getOptimizedPath = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const path = await optimizePath(field, task.type);
        setOptimizedPath(path);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };
    getOptimizedPath();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task.id, field.id]);

  const renderPathContainer = (title: string, path: PathPoint[], isLoading?: boolean, isOptimized?: boolean) => (
    <div className="flex-1">
      <h3 className={`text-lg font-semibold mb-2 ${isOptimized ? 'text-[#FFDF00]' : 'text-gray-300'}`}>{title}</h3>
      <div className="aspect-square bg-[#002f2f]/50 rounded-lg p-2 border border-[#005050] relative">
        {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFDF00]"></div>
            </div>
        ) : (
            <PathSVG path={path} width={field.bounds.width} height={field.bounds.height} className={isOptimized ? "text-[#FFDF00]" : "text-gray-400"} />
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center p-4">
      <div className="bg-[#003535] rounded-lg shadow-2xl p-6 w-full max-w-3xl relative border border-gray-600 max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <XCircleIcon className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-white">AI Path Optimizer</h2>
        </div>
        <p className="text-gray-400 mb-6">Optimizing path for <span className="font-bold text-white">{task.type}</span> on <span className="font-bold text-white">{field.name}</span>.</p>
        
        <div className="flex flex-col md:flex-row gap-6">
            {renderPathContainer('Standard Path', standardPath)}
            {renderPathContainer('AI Optimized Path', optimizedPath, isLoading, true)}
        </div>

        {error && <p className="text-red-400 mt-4 text-center">Error: {error}. Displaying mock data.</p>}
        
        <div className="mt-6 text-center">
             <button
              onClick={onClose}
              className="rounded-md bg-[#FFDF00] px-6 py-2 text-sm font-medium text-[#004040] shadow-sm hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:ring-offset-2 focus:ring-offset-[#003535]"
            >
              Close
            </button>
        </div>
      </div>
    </div>
  );
};
