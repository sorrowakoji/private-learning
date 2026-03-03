'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_FORUM_THREADS, MOCK_FORUM_POSTS } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { ThumbsUp, Reply } from 'lucide-react';

export default function ForumThreadPage() {
  const params = useParams();
  const router = useRouter();
  const threadId = params.id as string;
  const { user } = useAuth();

  const thread = MOCK_FORUM_THREADS.find(t => t.id === threadId);
  const posts = MOCK_FORUM_POSTS.filter(p => p.threadId === threadId);
  const [replyText, setReplyText] = useState('');
  const [likes, setLikes] = useState<Record<string, number>>({});

  if (!thread) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Thread not found</h1>
          <Link href="/forum">
            <Button>Back to Forum</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePostReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !replyText.trim()) return;
    // In a real app, this would be sent to the server
    console.log('Reply posted:', replyText);
    setReplyText('');
  };

  const handleLike = (postId: string) => {
    setLikes(prev => ({
      ...prev,
      [postId]: (prev[postId] || 0) + 1,
    }));
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Thread Header */}
      <section className="bg-card border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/forum" className="text-primary hover:underline text-sm mb-4 inline-block">
            ← Back to Forum
          </Link>
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded text-sm font-medium mb-4">
            {thread.category}
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">{thread.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <img
                src={thread.authorImage}
                alt={thread.author}
                className="w-8 h-8 rounded-full"
              />
              <span className="font-medium text-foreground">{thread.author}</span>
            </div>
            <span>•</span>
            <span>{new Date(thread.createdAt).toLocaleDateString()}</span>
            <span>•</span>
            <span>{thread.views} views</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Original Thread */}
          <div className="bg-card border border-border rounded-lg p-8 mb-8">
            <p className="text-foreground leading-relaxed">{thread.content}</p>
          </div>

          {/* Posts */}
          <div className="space-y-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground">{posts.length} Replies</h2>
            {posts.map((post, index) => (
              <div key={post.id} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={post.authorImage}
                    alt={post.author}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground">{post.author}</h3>
                      <span className="text-xs text-muted-foreground">
                        {index === 0 ? 'Original Post' : 'Reply'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-4">{post.content}</p>

                <div className="flex items-center gap-4 border-t border-border pt-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-sm">{(likes[post.id] || post.likes) + (likes[post.id] || 0)}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition">
                    <Reply className="w-4 h-4" />
                    <span className="text-sm">Reply</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Reply Form */}
          {user ? (
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Post a Reply</h3>
              <form onSubmit={handlePostReply}>
                <textarea
                  placeholder="Share your thoughts..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring mb-4 min-h-24"
                />
                <div className="flex gap-2 justify-end">
                  <Button variant="outline">Preview</Button>
                  <Button type="submit" disabled={!replyText.trim()}>
                    Post Reply
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground mb-4">Login to post a reply</p>
              <Link href="/auth/login">
                <Button>Login</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
