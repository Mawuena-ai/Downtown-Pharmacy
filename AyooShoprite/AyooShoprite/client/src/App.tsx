import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/hooks/use-auth";
import Home from "@/pages/home";
import CategoryPage from "@/pages/category";
import SearchPage from "@/pages/search";
import HelpCenter from "@/pages/help-center";
import TrackOrder from "@/pages/track-order";
import SellOnAyoo from "@/pages/sell-on-ayoo";
import NotFound from "@/pages/not-found";

function AppWithAuth() {
  const { isAuthModalOpen, closeAuthModal, login } = useAuth();
  
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/category/:slug" component={CategoryPage} />
        <Route path="/search/:query" component={SearchPage} />
        <Route path="/help-center" component={HelpCenter} />
        <Route path="/track-order" component={TrackOrder} />
        <Route path="/sell-on-ayoo" component={SellOnAyoo} />
        <Route component={NotFound} />
      </Switch>
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        onAuthSuccess={login}
      />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <AppWithAuth />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
