import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingProvider } from "@/contexts/loading-context";
import { GoogleProgressBar } from "@/components/google-progress-bar";
import { GlobalClickHandler } from "@/components/global-click-handler";
import Home from "@/pages/home";
import Services from "@/pages/services";
import Domains from "@/pages/domains";
import Billing from "@/pages/billing";
import Support from "@/pages/support";
import Settings from "@/pages/settings";
import Notifications from "@/pages/notifications";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/domains" component={Domains} />
      <Route path="/billing" component={Billing} />
      <Route path="/support" component={Support} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark">
          <LoadingProvider>
            <GoogleProgressBar />
            <GlobalClickHandler />
            <Toaster />
            <Router />
          </LoadingProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
