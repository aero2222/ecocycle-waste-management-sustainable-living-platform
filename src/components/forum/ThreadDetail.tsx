import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, ThumbsUp, Share2, MoreHorizontal, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ForumPost, ForumComment } from '../../../worker/entities';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';
interface ThreadDetailProps {
  thread: ForumPost;
  onClose?: () => void; // For mobile view
}
export function ThreadDetail({ thread, onClose }: ThreadDetailProps) {
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const user = useAppStore(s => s.user);
  useEffect(() => {
    const loadComments = async () => {
      try {
        const res = await api<ForumComment[]>(`/api/forum/posts/${thread.id}/comments`);
        setComments(res);
      } catch (error) {
        console.error('Failed to load comments:', error);
      }
    };
    loadComments();
  }, [thread.id]);
  const handlePostComment = async () => {
    if (!newComment.trim()) return;
    if (!user) {
      toast.error("Please sign in to comment");
      return;
    }
    setIsSubmitting(true);
    try {
      const comment = await api<ForumComment>(`/api/forum/posts/${thread.id}/comments`, {
        method: 'POST',
        body: JSON.stringify({
          content: newComment,
          authorId: user.id,
          authorName: user.name
        })
      });
      setComments([...comments, comment]);
      setNewComment('');
      toast.success("Comment posted!");
    } catch (error) {
      toast.error("Failed to post comment");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="flex flex-col h-full bg-card rounded-xl border shadow-sm overflow-hidden">
      {/* Thread Header */}
      <div className="p-6 border-b bg-muted/10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-foreground leading-tight">{thread.title}</h1>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose} className="md:hidden">
              Close
            </Button>
          )}
        </div>
        <div className="flex items-center gap-3 mb-6">
          <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${thread.authorId}`} />
            <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-foreground">{thread.authorName || 'Anonymous'}</p>
            <p className="text-xs text-muted-foreground">
              Posted {formatDistanceToNow(thread.createdAt, { addSuffix: true })} in <span className="font-medium text-primary">{thread.category}</span>
            </p>
          </div>
        </div>
        <div className="prose prose-stone dark:prose-invert max-w-none text-sm leading-relaxed">
          <p>{thread.content}</p>
        </div>
        <div className="flex items-center gap-2 mt-6">
          {thread.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs font-normal text-muted-foreground">
              #{tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
              <ThumbsUp className="w-4 h-4 mr-2" />
              {thread.upvotes} Upvotes
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
              <MessageSquare className="w-4 h-4 mr-2" />
              {comments.length} Comments
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      {/* Comments Section */}
      <ScrollArea className="flex-1 bg-muted/5">
        <div className="p-6 space-y-6">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No comments yet. Be the first to share your thoughts!
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-4 group">
                <Avatar className="h-8 w-8 mt-1 border border-border">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.authorId}`} />
                  <AvatarFallback><User className="w-3 h-3" /></AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{comment.authorName}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-foreground/90 leading-relaxed bg-background p-3 rounded-lg border shadow-sm">
                    {comment.content}
                  </div>
                  <div className="flex items-center gap-4 pt-1">
                    <button className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors">Reply</button>
                    <button className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors">Like</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      {/* Reply Input */}
      <div className="p-4 bg-background border-t">
        <div className="flex gap-3">
          <Avatar className="h-8 w-8 hidden sm:block">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id || 'guest'}`} />
            <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
          </Avatar>
          <div className="flex-1 flex gap-2">
            <Textarea
              placeholder={user ? "Write a comment..." : "Sign in to comment"}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[44px] max-h-32 resize-none py-3"
              disabled={!user || isSubmitting}
            />
            <Button 
              size="icon" 
              className="h-[44px] w-[44px] shrink-0 btn-gradient"
              onClick={handlePostComment}
              disabled={!user || !newComment.trim() || isSubmitting}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}