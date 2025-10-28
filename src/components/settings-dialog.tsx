"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/contexts/user-context";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState, useEffect } from "react";
import { Trimester, Assessment } from "@/lib/data";
import { Plus, Trash2 } from "lucide-react";

type SettingsDialogProps = {
  children: React.ReactNode;
  assessments: Record<Trimester, Assessment[]>;
  setAssessments: (
    assessments: Record<Trimester, Assessment[]> | ((prev: Record<Trimester, Assessment[]>) => Record<Trimester, Assessment[]>)
  ) => void;
};

export function SettingsDialog({
  children,
  assessments: initialAssessments,
  setAssessments: setParentAssessments,
}: SettingsDialogProps) {
  const { role } = useUser();
  const [open, setOpen] = useState(false);
  const [assessments, setAssessments] = useState(initialAssessments);

  useEffect(() => {
    setAssessments(initialAssessments);
  }, [initialAssessments, open]);

  const handleAddAssessment = (trimester: Trimester) => {
    setAssessments((prev) => ({
      ...prev,
      [trimester]: [
        ...prev[trimester],
        { id: `t${trimester}a${Date.now()}`, name: "New Assessment" },
      ],
    }));
  };

  const handleRemoveAssessment = (trimester: Trimester, id: string) => {
    setAssessments((prev) => ({
      ...prev,
      [trimester]: prev[trimester].filter((a) => a.id !== id),
    }));
  };

  const handleAssessmentNameChange = (
    trimester: Trimester,
    id: string,
    name: string
  ) => {
    setAssessments((prev) => ({
      ...prev,
      [trimester]: prev[trimester].map((a) =>
        a.id === id ? { ...a, name } : a
      ),
    }));
  };

  const handleSaveChanges = () => {
    setParentAssessments(assessments);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Settings</DialogTitle>
          <DialogDescription>
            Manage your gradebook settings and integrations.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue={role === "admin" ? "integration" : "columns"}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="columns">Grade Structure</TabsTrigger>
            <TabsTrigger value="integration" disabled={role !== "admin"}>
              Google Sheets
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="columns"
            className="mt-4 max-h-[50vh] overflow-y-auto pr-4"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Configure the assessment columns for each trimester.
            </p>
            <div className="space-y-6">
              {(
                Object.keys(assessments) as unknown as Trimester[]
              ).map((trimester) => (
                <div key={trimester}>
                  <h4 className="font-medium mb-2 text-primary">
                    Trimester {trimester}
                  </h4>
                  <div className="space-y-2">
                    {assessments[trimester].map((assessment) => (
                      <div key={assessment.id} className="flex items-center gap-2">
                        <Input
                          value={assessment.name}
                          onChange={(e) =>
                            handleAssessmentNameChange(
                              trimester,
                              assessment.id,
                              e.target.value
                            )
                          }
                          placeholder="e.g. Quiz 1"
                          aria-label={`Assessment name for Trimester ${trimester}`}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() =>
                            handleRemoveAssessment(trimester, assessment.id)
                          }
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => handleAddAssessment(trimester)}
                    >
                      <Plus className="mr-2 size-4" />
                      Add Assessment
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="integration" className="mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sheet-url">Google Sheet URL</Label>
                <Input
                  id="sheet-url"
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                />
                <p className="text-xs text-muted-foreground">
                  Paste the URL of the Google Sheet you want to sync with.
                </p>
              </div>
              <Button className="bg-accent hover:bg-accent/90">
                Connect Sheet
              </Button>
            </div>
          </TabsContent>
        </Tabs>
        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSaveChanges}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
