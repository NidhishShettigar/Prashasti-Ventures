import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Energy from "./pages/Energy";
import Agro from "./pages/Agro";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import ScrollMemory from "./components/ScrollMemory";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollMemory />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/energy" element={<Energy />} />
          <Route path="/agro" element={<Agro />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
