import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import MTR02Page from "@/pages/mtr02";
import SL101Page from "@/pages/sl101";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/mtr02" component={MTR02Page} />
      <Route path="/sl101" component={SL101Page} />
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
