import React from 'react';
import { MessageSquare, Eye, ThumbsUp, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { ForumPost } from '../../../worker/entities';
interface ForumThreadListProps {
  threads: ForumPost[];
  activeThreadId?: string;
  onSelectThread: (threadId: string) => void;
  isLoading: boolean;
}
export function ForumThreadList({ threads, activeThreadId, onSelectThread, isLoading }: ForumThreadListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-muted/50 animate-pulse" />
        ))}
      </div>
    );
  }
  if (threads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center p-8">
        <MessageSquare className="w-12 h-12 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium">No discussions yet</h3>
        <p className="text-muted-foreground text-sm mt-1">Be the first to start a conversation in this category!</p>
      </div>
    );
  }
  return (
    <ScrollArea className="h-[calc(100vh-12rem)]">
      <div className="space-y-3 p-1">
        {threads.map((thread) => (
          <div
            key={thread.id}
            onClick={() => onSelectThread(thread.id)}
            className={cn(
              "group flex flex-col gap-2 p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md",
              activeThreadId === thread.id
                ? "bg-primary/5 border-primary/30 shadow-sm"
                : "bg-card border-border/50 hover:border-primary/20"
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className={cn(
                "font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors",
                activeThreadId === thread.id ? "text-primary" : "text-foreground"
              )}>
                {thread.title}
              </h3>
              {thread.category && (
                <Badge variant="secondary" className="shrink-0 text-[10px] px-2 py-0.5 h-5">
                  {thread.category}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {thread.content}
            </p>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/30">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" /> {thread.upvotes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" /> {thread.replyCount || 0}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" /> {thread.views}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {formatDistanceToNow(thread.createdAt, { addSuffix: true })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}