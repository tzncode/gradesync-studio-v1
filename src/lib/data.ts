import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Student = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
};

export type Assessment = {
  id: string;
  name: string;
};

export type Grade = {
  studentId: string;
  assessmentId: string;
  score: number | null;
};

export type Trimester = 1 | 2 | 3;

export const students: Student[] = [
  { id: '1', name: 'Liam Johnson', avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-1')! },
  { id: '2', name: 'Olivia Smith', avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-2')! },
  { id: '3', name: 'Noah Williams', avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-3')! },
  { id: '4', name: 'Emma Brown', avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-4')! },
];

export const assessmentsByTrimester: Record<Trimester, Assessment[]> = {
  1: [
    { id: 't1a1', name: 'Quiz 1' },
    { id: 't1a2', name: 'Quiz 2' },
    { id: 't1a3', name: 'Mid-term Exam' },
  ],
  2: [
    { id: 't2a1', name: 'Project' },
    { id: 't2a2', name: 'Quiz 3' },
    { id: 't2a3', name: 'Final Exam' },
  ],
  3: [
    { id: 't3a1', name: 'Homework 1' },
    { id: 't3a2', name: 'Homework 2' },
    { id: 't3a3', name: 'Presentation' },
    { id: 't3a4', name: 'Final Project' },
  ],
};

export const grades: Grade[] = [
  // Trimester 1
  { studentId: '1', assessmentId: 't1a1', score: 85 },
  { studentId: '1', assessmentId: 't1a2', score: 92 },
  { studentId: '1', assessmentId: 't1a3', score: 88 },
  { studentId: '2', assessmentId: 't1a1', score: 78 },
  { studentId: '2', assessmentId: 't1a2', score: 81 },
  { studentId: '2', assessmentId: 't1a3', score: 80 },
  { studentId: '3', assessmentId: 't1a1', score: 95 },
  { studentId: '3', assessmentId: 't1a2', score: 91 },
  { studentId: '3', assessmentId: 't1a3', score: 96 },
  { studentId: '4', assessmentId: 't1a1', score: 65 },
  { studentId: '4', assessmentId: 't1a2', score: 72 },
  { studentId: '4', assessmentId: 't1a3', score: 68 },
  // Trimester 2
  { studentId: '1', assessmentId: 't2a1', score: 90 },
  { studentId: '1', assessmentId: 't2a2', score: 88 },
  { studentId: '1', assessmentId: 't2a3', score: 92 },
  { studentId: '2', assessmentId: 't2a1', score: 88 },
  { studentId: '3', assessmentId: 't2a1', score: 94 },
  { studentId: '4', assessmentId: 't2a1', score: 74 },
];
