import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useUser } from "@clerk/react";
import ProtectedRoute from "@/components/ProtectedRoute";
import SignInPage from "@/pages/SignIn";
import SignUpPage from "@/pages/SignUp";
import Onboarding from "@/pages/Onboarding";
import Home from "./pages/Home";
import Milestones from "./pages/Milestones";
import Tips from "./pages/Tips";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function OnboardingGuard() {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return null;
  if (user?.unsafeMetadata?.onboardingComplete) {
    return <Navigate to="/home" replace />;
  }
  return <Onboarding />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public auth routes */}
          <Route path="/sign-in/*" element={<SignInPage />} />
          <Route path="/sign-up/*" element={<SignUpPage />} />
          <Route path="/onboarding" element={<OnboardingGuard />} />

          {/* All existing app routes wrapped in ProtectedRoute */}
          <Route path="/home" element={
            <ProtectedRoute><Home /></ProtectedRoute>
          } />
          <Route path="/milestones" element={
            <ProtectedRoute><Milestones /></ProtectedRoute>
          } />
          <Route path="/tips" element={
            <ProtectedRoute><Tips /></ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute><SettingsPage /></ProtectedRoute>
          } />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
