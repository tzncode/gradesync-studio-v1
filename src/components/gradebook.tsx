"use client";

import { useState, useMemo, useTransition } from "react";
import {
  Student,
  Assessment,
  Grade,
  Trimester,
} from "@/lib/data";
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { GradeTable } from "./grade-table";
import { Button } from "./ui/button";
import { toast } from "@/hooks/use-toast";
import { saveGrades } from "@/lib/actions";
import { FileScan } from "lucide-react";

type GradebookProps = {
  students: Student[];
  setStudents: (students: Student[] | ((prev: Student[]) => Student[])) => void;
  assessments: Record<Trimester, Assessment[]>;
  initialGrades: Grade[];
};

export function Gradebook({
  students,
  setStudents,
  assessments,
  initialGrades,
}: GradebookProps) {
  const [grades, setGrades] = useState<Grade[]>(initialGrades);
  const [activeTrimester, setActiveTrimester] = useState<Trimester>(1);
  const [isPending, startTransition] = useTransition();

  const handleGradeChange = (
    studentId: string,
    assessmentId: string,
    score: number | null
  ) => {
    setGrades((prevGrades) => {
      const newGrades = [...prevGrades];
      const gradeIndex = newGrades.findIndex(
        (g) => g.studentId === studentId && g.assessmentId === assessmentId
      );
      if (gradeIndex !== -1) {
        newGrades[gradeIndex] = { ...newGrades[gradeIndex], score };
      } else {
        newGrades.push({ studentId, assessmentId, score });
      }
      return newGrades;
    });
  };

  const handleStudentNameChange = (studentId: string, newName: string) => {
    setStudents((prevStudents) =>
      prevStudents.map((s) => (s.id === studentId ? { ...s, name: newName } : s))
    );
  };

  const handleSaveChanges = () => {
    startTransition(async () => {
      try {
        await saveGrades(grades);
        toast({
          title: "Grades Synced",
          description: "Your changes have been successfully saved to the sheet.",
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Sync Error",
          description: "Failed to save grades. Please try again.",
        });
      }
    });
  };

  const currentAssessments = assessments[activeTrimester];

  const gradesForCurrentTrimester = useMemo(() => {
    const currentAssessmentIds = new Set(currentAssessments.map((a) => a.id));
    return grades.filter((g) => currentAssessmentIds.has(g.assessmentId));
  }, [grades, currentAssessments]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="font-headline text-3xl font-semibold tracking-tight">
          Class Dashboard
        </h1>
        <Button onClick={handleSaveChanges} disabled={isPending}>
          <FileScan className="mr-2" />
          {isPending ? "Syncing..." : "Sync Grades"}
        </Button>
      </div>
      <Tabs
        defaultValue="1"
        onValueChange={(val) => setActiveTrimester(Number(val) as Trimester)}
        className="w-full"
      >
        <TabsList>
          <TabsTrigger value="1">Trimester 1</TabsTrigger>
          <TabsTrigger value="2">Trimester 2</TabsTrigger>
          <TabsTrigger value="3">Trimester 3</TabsTrigger>
        </TabsList>

        <Card className="mt-4">
          <CardContent className="p-0">
            <GradeTable
              students={students}
              assessments={currentAssessments}
              grades={gradesForCurrentTrimester}
              onGradeChange={handleGradeChange}
              onStudentNameChange={handleStudentNameChange}
            />
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
