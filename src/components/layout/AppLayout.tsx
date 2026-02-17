import React, { useEffect } from "react";
import { Navbar } from "./Navbar";
import { useAppStore } from "@/lib/store";
import { Toaster } from "@/components/ui/sonner";
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
  className?: string;
  contentClassName?: string;
};
export function AppLayout({ children, container = false, className, contentClassName }: AppLayoutProps): JSX.Element {
  const fetchSettings = useAppStore((s) => s.fetchSettings);
  const settings = useAppStore((s) => s.settings);
  // Initial fetch of global settings
  useEffect(() => {
    if (!settings) {
      fetchSettings();
    }
  }, [fetchSettings, settings]);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />
      <main className={`flex-1 flex flex-col ${className || ''}`}>
        {container ? (
          <div className={"w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 flex-1" + (contentClassName ? ` ${contentClassName}` : "")}>
            {children}
          </div>
        ) : (
          children
        )}
      </main>
      <footer className="border-t bg-secondary/30 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} {settings?.siteName || 'EcoCycle'}. All rights reserved.</p>
            <p className="mt-1">Built with ❤️ by Aurelia | Your AI Co-founder</p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
      <Toaster richColors closeButton position="top-center" />
    </div>
  );
}