import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SearchProvider } from "@/components/SearchContext";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Profile from "./pages/Profile.tsx";
import QR from "./pages/QR.tsx";
import Review from "./pages/Review.tsx";
import Workers from "./pages/Workers.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Join from "./pages/Join.tsx";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <SearchProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/qr" element={<QR />} />
              <Route path="/review/:id" element={<Review />} />
              <Route path="/workers" element={<Workers />} />
              <Route path="/join" element={<Join />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </SearchProvider>
  </ThemeProvider>
);

export default App;
