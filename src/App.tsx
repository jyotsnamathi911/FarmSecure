import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BottomNav from "@/components/BottomNav";
import Index from "./pages/Index";
import Farms from "./pages/Farms";
import Livestock from "./pages/Livestock";
import DailyLog from "./pages/DailyLog";
import Biosecurity from "./pages/Biosecurity";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen pb-20">
          <main className="max-w-lg mx-auto px-4 pt-6">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/farms" element={<Farms />} />
              <Route path="/livestock" element={<Livestock />} />
              <Route path="/daily-log" element={<DailyLog />} />
              <Route path="/biosecurity" element={<Biosecurity />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <BottomNav />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
