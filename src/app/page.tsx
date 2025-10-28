import { AppSidebar } from "@/components/app-sidebar";
import { Gradebook } from "@/components/gradebook";
import { Header } from "@/components/header";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";

export default function Home() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <AppSidebar />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="min-h-[calc(100svh-4rem)] p-4 sm:p-6 lg:p-8">
          <Gradebook />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
