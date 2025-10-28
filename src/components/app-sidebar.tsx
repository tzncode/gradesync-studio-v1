"use client";
import { LayoutDashboard, Users, Settings } from "lucide-react";
import { Logo } from "@/components/icons";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { SettingsDialog } from "@/components/settings-dialog";
import { Separator } from "./ui/separator";
import { Assessment, Trimester } from "@/lib/data";
import { usePathname } from "next/navigation";
import Link from "next/link";

type AppSidebarProps = {
  assessments: Record<Trimester, Assessment[]>;
  setAssessments: (
    assessments: Record<Trimester, Assessment[]> | ((prev: Record<Trimester, Assessment[]>) => Record<Trimester, Assessment[]>)
  ) => void;
};

export function AppSidebar({ assessments, setAssessments }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="size-7 shrink-0 text-primary" />
          <h1 className="font-headline text-xl font-semibold">GradeSync</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/"}
              tooltip="Dashboard"
            >
              <Link href="/">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/students"}
              tooltip="Students"
            >
              <Link href="/students">
                <Users />
                <span>Students</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SettingsDialog
              assessments={assessments}
              setAssessments={setAssessments}
            >
              <SidebarMenuButton tooltip="Settings">
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SettingsDialog>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
