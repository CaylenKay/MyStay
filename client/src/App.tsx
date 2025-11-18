import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import NotFound from "@/pages/not-found";

// Guest pages
import GuestWelcome from "@/pages/guest-welcome";
import GuestDashboard from "@/pages/guest-dashboard";
import GuestMessages from "@/pages/guest-messages";
import GuestServices from "@/pages/guest-services";
import GuestOrders from "@/pages/guest-orders";
import GuestForms from "@/pages/guest-forms";
import GuestProfile from "@/pages/guest-profile";

// Staff pages
import StaffLogin from "@/pages/staff-login";
import StaffDashboard from "@/pages/staff-dashboard";
import StaffRequests from "@/pages/staff-requests";
import StaffMessages from "@/pages/staff-messages";
import StaffCallLogs from "@/pages/staff-call-logs";
import StaffAnalytics from "@/pages/staff-analytics";
import StaffSettings from "@/pages/staff-settings";

function GuestRouter() {
  return (
    <Switch>
      <Route path="/" component={GuestWelcome} />
      <Route path="/guest/dashboard" component={GuestDashboard} />
      <Route path="/guest/messages" component={GuestMessages} />
      <Route path="/guest/services" component={GuestServices} />
      <Route path="/guest/orders" component={GuestOrders} />
      <Route path="/guest/forms" component={GuestForms} />
      <Route path="/guest/profile" component={GuestProfile} />
      <Route path="/staff/login" component={StaffLogin} />
      <Route path="/staff/*?" component={StaffLayout} />
      <Route component={NotFound} />
    </Switch>
  );
}

function StaffLayout() {
  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  } as React.CSSProperties;

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-2 border-b bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
          </header>
          <main className="flex-1 overflow-auto bg-background">
            <Switch>
              <Route path="/staff" component={StaffDashboard} />
              <Route path="/staff/requests" component={StaffRequests} />
              <Route path="/staff/messages" component={StaffMessages} />
              <Route path="/staff/calls" component={StaffCallLogs} />
              <Route path="/staff/analytics" component={StaffAnalytics} />
              <Route path="/staff/settings" component={StaffSettings} />
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <GuestRouter />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
