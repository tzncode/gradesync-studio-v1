"use client";

import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Student,
  Assessment,
  Trimester,
  students as initialStudents,
  assessmentsByTrimester as initialAssessments,
} from "@/lib/data";
import { StudentRoster } from "@/components/student-roster";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
    const [assessments, setAssessments] = useState<
    Record<Trimester, Assessment[]>
  >(initialAssessments);

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
         <AppSidebar
          assessments={assessments}
          setAssessments={setAssessments}
        />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="min-h-[calc(100svh-4rem)] p-4 sm:p-6 lg:p-8">
            <StudentRoster students={students} setStudents={setStudents} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
