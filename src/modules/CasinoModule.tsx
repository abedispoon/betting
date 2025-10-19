import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

interface CasinoModuleProps {
  children: ReactNode;
  onExit?: () => void;
}

const queryClient = new QueryClient();

export const CasinoModule = ({ children, onExit }: CasinoModuleProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="casino-module-container">
          <header className="casino-header">
            <h1>Casino en ligne</h1>
            {onExit && (
              <button
                onClick={onExit}
                className="exit-button"
              >
                Retour
              </button>
            )}
          </header>
          {children}
        </div>
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </QueryClientProvider>
  );
};