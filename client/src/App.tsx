import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Splash from "@/pages/splash";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Home from "@/pages/home";
import Report from "@/pages/report";
import ViewReports from "@/pages/view-reports";
import Rewards from "@/pages/rewards";
import Profile from "@/pages/profile";

import Notifications from "@/pages/notifications";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/splash" component={Splash} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/report" component={Report} />
      <Route path="/view-reports" component={ViewReports} />
      <Route path="/rewards" component={Rewards} />
      <Route path="/profile" component={Profile} />

      <Route path="/notifications" component={Notifications} />
      <Route path="/" component={Splash} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
