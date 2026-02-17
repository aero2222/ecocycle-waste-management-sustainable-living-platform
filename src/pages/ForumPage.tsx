import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ForumThreadList } from '@/components/forum/ForumThreadList';
import { ThreadDetail } from '@/components/forum/ThreadDetail';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MessageSquarePlus, Hash } from 'lucide-react';
import { api } from '@/lib/api-client';
import { ForumPost } from '../../worker/entities';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
const CATEGORIES = ['All', 'General', 'Tips & Tricks', 'Upcycling Projects', 'Local Events', 'Marketplace'];
export function ForumPage() {
  const [threads, setThreads] = useState<ForumPost[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();
  useEffect(() => {
    const loadThreads = async () => {
      setIsLoading(true);
      try {
        // In a real app, pass category as query param
        const res = await api<ForumPost[]>('/api/forum/posts');
        setThreads(res);
        // On desktop, select first thread by default if none selected
        // We check !activeThreadId to prevent overriding user selection if they navigated back or something similar
        // However, since this effect runs on category change, we might want to reset or keep selection.
        // For now, we only auto-select if nothing is selected.
        if (!isMobile && res.length > 0 && !activeThreadId) {
          setActiveThreadId(res[0].id);
        }
      } catch (error) {
        console.error('Failed to load threads:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadThreads();
    // We include activeThreadId in dependency array to satisfy linter, 
    // but we guard the setter to prevent loops.
    // Actually, if we include activeThreadId, and we set it inside, it might loop if we are not careful.
    // The logic `if (!activeThreadId)` prevents the loop because once it is set, the condition fails.
  }, [selectedCategory, isMobile, activeThreadId]); 
  const activeThread = threads.find(t => t.id === activeThreadId);
  return (
    <AppLayout container className="h-[calc(100vh-4rem)] overflow-hidden" contentClassName="h-full py-4 md:py-6">
      <div className="flex flex-col h-full gap-4">
        {/* Forum Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4 shrink-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold">Community Forum</h1>
            <p className="text-muted-foreground text-sm">Connect with fellow eco-warriors.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search discussions..." className="pl-9 h-9 rounded-full bg-background" />
            </div>
            <Button size="sm" className="rounded-full btn-gradient h-9">
              <MessageSquarePlus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>
        {/* Categories Bar (Mobile: Horizontal Scroll, Desktop: Sidebar integration) */}
        <div className="flex gap-2 overflow-x-auto pb-2 shrink-0 md:hidden no-scrollbar">
          {CATEGORIES.map(cat => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className="cursor-pointer whitespace-nowrap px-3 py-1"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
        {/* Main Content Area */}
        <div className="flex flex-1 gap-6 min-h-0">
          {/* Left Sidebar: Categories & Thread List */}
          <div className={cn(
            "flex flex-col gap-4 w-full md:w-[350px] lg:w-[400px] shrink-0 transition-all duration-300",
            isMobile && activeThreadId ? "hidden" : "flex"
          )}>
            {/* Desktop Categories */}
            <div className="hidden md:flex flex-wrap gap-2 p-4 bg-secondary/20 rounded-xl border border-border/50">
              {CATEGORIES.map(cat => (
                <Badge
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'secondary'}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>
            <ForumThreadList 
              threads={threads} 
              activeThreadId={activeThreadId || undefined}
              onSelectThread={setActiveThreadId}
              isLoading={isLoading}
            />
          </div>
          {/* Right Pane: Thread Detail */}
          <div className={cn(
            "flex-1 min-w-0 bg-background md:bg-transparent",
            isMobile && !activeThreadId ? "hidden" : "block"
          )}>
            {activeThread ? (
              <ThreadDetail 
                thread={activeThread} 
                onClose={() => setActiveThreadId(null)}
              />
            ) : (
              <div className="hidden md:flex flex-col items-center justify-center h-full text-center p-8 border-2 border-dashed rounded-xl bg-muted/10">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Hash className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-medium">Select a conversation</h3>
                <p className="text-muted-foreground max-w-sm mt-2">
                  Choose a thread from the list to view the discussion or start a new topic.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}