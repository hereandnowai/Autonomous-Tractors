
import React from 'react';
import type { Tractor, Task, Field } from './types';
import { TractorStatus, TaskType, TaskStatus } from './types';

export const INITIAL_TRACTORS: Tractor[] = [
  { id: 1, name: 'Tractor-Alpha', status: TractorStatus.Idle, batteryLevel: 88, location: { x: 10, y: 15 }, currentTaskId: null },
  { id: 2, name: 'Tractor-Beta', status: TractorStatus.Idle, batteryLevel: 95, location: { x: 85, y: 75 }, currentTaskId: null },
  { id: 3, name: 'Tractor-Gamma', status: TractorStatus.Charging, batteryLevel: 22, location: { x: 10, y: 90 }, currentTaskId: null },
];

export const INITIAL_FIELDS: Field[] = [
  { id: 1, name: 'North Field', crop: 'Corn', bounds: { x: 20, y: 5, width: 35, height: 40 } },
  { id: 2, name: 'West Valley', crop: 'Wheat', bounds: { x: 20, y: 50, width: 35, height: 40 } },
  { id: 3, name: 'East Ridge', crop: 'Soybeans', bounds: { x: 60, y: 5, width: 35, height: 85 } },
];

export const INITIAL_TASKS: Task[] = [
  { id: 1, tractorId: null, fieldId: 1, type: TaskType.Plowing, status: TaskStatus.Queued, progress: 0, scheduledAt: new Date() },
  { id: 2, tractorId: null, fieldId: 3, type: TaskType.Seeding, status: TaskStatus.Queued, progress: 0, scheduledAt: new Date(Date.now() + 3600 * 1000) },
];

export const TRACTOR_SPEED = 5; // units per interval

// Icons
export const TractorIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M21.92,11.6C21.46,11.23,20.8,11,20,11H13.24L12.08,9.25C11.6,8.44,11.21,7.5,11,6.41V6.38C11,5.35,10.74,4.36,10.27,3.5C9.5,2.2,8.04,1.5,6.5,1.5C4.84,1.5,3.5,2.84,3.5,4.5C3.5,6.16,4.84,7.5,6.5,7.5C7.2,7.5,7.85,7.27,8.38,6.88C8.59,7.8,9,8.62,9.54,9.25L10.7,11H8C7.47,11,7,11.19,6.61,11.58C5.5,12.69,5.5,14.5,6.61,15.61C7.72,16.72,9.53,16.72,10.64,15.61C11.13,15.12,11.42,14.45,11.53,13.75H12.5L13.58,15.64C14.39,17.15,15.8,18.5,17.5,18.5C19.16,18.5,20.5,17.16,20.5,15.5C20.5,14.13,19.66,13,18.4,12.56L18.12,12.44L17.5,11H20C20.8,11,21.46,11.23,21.92,11.6L22,11.68V11.6C22,11.6,22,11.6,21.92,11.6M6.5,6A1.5,1.5 0 0,1 5,4.5A1.5,1.5 0 0,1 6.5,3A1.5,1.5 0 0,1 8,4.5A1.5,1.5 0 0,1 6.5,6M17.5,17A1.5,1.5 0 0,1 16,15.5A1.5,1.5 0 0,1 17.5,14A1.5,1.5 0 0,1 19,15.5A1.5,1.5 0 0,1 17.5,17Z" />
         <path fillRule="evenodd" clipRule="evenodd" d="M3 19.5c0-.28.22-.5.5-.5h17a.5.5 0 0 1 0 1h-17a.5.5 0 0 1-.5-.5z" />
         <path fillRule="evenodd" clipRule="evenodd" d="M4 22.5c0-.28.22-.5.5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5z" />
         <path fillRule="evenodd" clipRule="evenodd" d="M18 22.5c0-.28.22-.5.5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5z" />
    </svg>
);


export const PlusIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

export const CheckCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const XCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const WrenchScrewdriverIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.664 1.208-.766M11.42 15.17l-4.636 4.636a2.121 2.121 0 0 1-3 3L1.75 15.5l4.636-4.636 3.03 2.496Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.25.75.385.385a2.25 2.25 0 0 1 0 3.182l-5.5 5.5a2.25 2.25 0 0 1-3.182 0l-.385-.385a2.25 2.25 0 0 1 0-3.182l5.5-5.5a2.25 2.25 0 0 1 3.182 0Z" />
  </svg>
);

export const BoltIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
);

export const CpuChipIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5m0 15v-1.5M12 4.5v-1.5m0 18v-1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6H6a6 6 0 0 0 6 6Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5.25a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6Z" />
    </svg>
);

// Social Media Icons
export const BlogIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
    </svg>
);

export const LinkedInIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

export const InstagramIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" />
    </svg>
);

export const GithubIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
);

export const XIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 7.184L18.901 1.153zm-1.61 19.7h2.54a1 1 0 0 0 .93-.654L9.46 3.107H6.84l9.451 17.746z" />
    </svg>
);

export const YoutubeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.582 6.186A2.69 2.69 0 0 0 19.688 4.3a36.43 36.43 0 0 0-7.688-.4 36.43 36.43 0 0 0-7.688.4A2.69 2.69 0 0 0 2.418 6.186 28.37 28.37 0 0 0 2 12a28.37 28.37 0 0 0 .418 5.814 2.69 2.69 0 0 0 1.894 1.886 36.43 36.43 0 0 0 7.688.4 36.43 36.43 0 0 0 7.688-.4 2.69 2.69 0 0 0 1.894-1.886A28.37 28.37 0 0 0 22 12a28.37 28.37 0 0 0-.418-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);