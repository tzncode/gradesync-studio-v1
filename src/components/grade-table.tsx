"use client";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Student, Assessment, Grade } from "@/lib/data";

type GradeTableProps = {
  students: Student[];
  assessments: Assessment[];
  grades: Grade[];
  onGradeChange: (
    studentId: string,
    assessmentId: string,
    score: number | null
  ) => void;
  onStudentNameChange: (studentId: string, newName: string) => void;
};

export function GradeTable({
  students,
  assessments,
  grades,
  onGradeChange,
  onStudentNameChange,
}: GradeTableProps) {
  const getGrade = (studentId: string, assessmentId: string) => {
    return grades.find(
      (g) => g.studentId === studentId && g.assessmentId === assessmentId
    )?.score;
  };

  const getAverage = (studentId: string) => {
    const studentGrades = grades
      .filter((g) => g.studentId === studentId)
      .map((g) => g.score)
      .filter((s): s is number => s !== null && s !== undefined);

    if (studentGrades.length === 0) return null;
    const sum = studentGrades.reduce((a, b) => a + b, 0);
    return (sum / studentGrades.length).toFixed(1);
  };

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-full whitespace-nowrap">
        <TableHeader>
          <TableRow>
            <TableHead className="sticky left-0 z-10 w-[250px] border-r bg-card">
              Student
            </TableHead>
            {assessments.map((assessment) => (
              <TableHead key={assessment.id} className="text-center">
                {assessment.name}
              </TableHead>
            ))}
            <TableHead className="text-center font-semibold text-primary">
              Trimester Average
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="sticky left-0 z-10 w-[250px] border-r bg-card font-medium">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={student.avatar.imageUrl}
                      alt={student.name}
                      data-ai-hint={student.avatar.imageHint}
                    />
                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <Input
                    value={student.name}
                    onChange={(e) =>
                      onStudentNameChange(student.id, e.target.value)
                    }
                    className="w-full border-none bg-transparent focus-visible:ring-0"
                    aria-label={`Student name ${student.name}`}
                  />
                </div>
              </TableCell>
              {assessments.map((assessment) => (
                <TableCell key={assessment.id}>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    className="mx-auto w-20 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    value={getGrade(student.id, assessment.id) ?? ""}
                    onChange={(e) =>
                      onGradeChange(
                        student.id,
                        assessment.id,
                        e.target.value === "" ? null : Number(e.target.value)
                      )
                    }
                    aria-label={`Grade for ${student.name} in ${assessment.name}`}
                  />
                </TableCell>
              ))}
              <TableCell className="text-center font-bold text-lg text-primary">
                {getAverage(student.id) ?? "–"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
