"use client";

import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { Gradebook } from "@/components/gradebook";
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
  grades as initialGrades,
} from "@/lib/data";

export default function DashboardPage() {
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
          <Gradebook
            students={students}
            setStudents={setStudents}
            assessments={assessments}
            initialGrades={initialGrades}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
