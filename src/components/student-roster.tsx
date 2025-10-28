"use client";

import { useState } from "react";
import { Student } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Trash2 } from "lucide-react";

type StudentRosterProps = {
  students: Student[];
  setStudents: (students: Student[] | ((prev: Student[]) => Student[])) => void;
};

export function StudentRoster({ students, setStudents }: StudentRosterProps) {
  const [newStudentName, setNewStudentName] = useState("");

  const handleAddStudent = () => {
    if (newStudentName.trim() === "") return;

    const newStudent: Student = {
      id: `${Date.now()}`,
      name: newStudentName.trim(),
      // Assign a random avatar for new students
      avatar: PlaceHolderImages[Math.floor(Math.random() * 4)]
    };

    setStudents((prev) => [...prev, newStudent]);
    setNewStudentName("");
  };

  const handleRemoveStudent = (id: string) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };
  
  const handleNameChange = (id: string, name: string) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === id ? { ...student, name } : student))
    );
  };

  return (
    <div className="space-y-6">
       <h1 className="font-headline text-3xl font-semibold tracking-tight">
          Student Roster
        </h1>

      <Card>
        <CardHeader>
          <CardTitle>Add New Student</CardTitle>
          <CardDescription>
            Enter the name of the new student to add them to the roster.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="text"
              placeholder="Student Name"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddStudent()}
            />
            <Button onClick={handleAddStudent}>
              <Plus className="mr-2" /> Add Student
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Roster</CardTitle>
          <CardDescription>
            View and manage your list of students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Avatar</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={student.avatar.imageUrl}
                        alt={student.name}
                        data-ai-hint={student.avatar.imageHint}
                      />
                      <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell>
                    <Input
                      value={student.name}
                      onChange={(e) => handleNameChange(student.id, e.target.value)}
                      className="border-none bg-transparent p-0 focus-visible:ring-0"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveStudent(student.id)}
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                      <span className="sr-only">Remove Student</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
