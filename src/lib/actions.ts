"use server";

import { z } from "zod";
import type { Grade } from "./data";

const gradeSchema = z.object({
  studentId: z.string(),
  assessmentId: z.string(),
  score: z.number().min(0).max(100).nullable(),
});

const gradesSchema = z.array(gradeSchema);

export async function saveGrades(grades: Grade[]) {
  const validatedGrades = gradesSchema.safeParse(grades);

  if (!validatedGrades.success) {
    console.error(validatedGrades.error);
    throw new Error("Invalid grade data.");
  }

  // Simulate saving to Google Sheets
  console.log("Saving grades:", validatedGrades.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  // To simulate an error, uncomment the following line
  // throw new Error("Failed to connect to Google Sheets.");

  return { success: true, message: "Grades saved successfully." };
}
