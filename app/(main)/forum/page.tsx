'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_FORUM_THREADS, FORUM_CATEGORIES } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { Search, MessageSquare, Eye, Plus } from 'lucide-react';

export default function ForumPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredThreads = useMemo(() => {
    return MOCK_FORUM_THREADS.filter(thread => {
      const matchesSearch = thread.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || thread.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-card to-background border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Community Forum</h1>
              <p className="text-muted-foreground">Connect with learners and get help from instructors</p>
            </div>
            {user && (
              <Link href="/forum/new">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Thread
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Search */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search threads..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  {FORUM_CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left px-3 py-2 rounded-md transition ${
                        selectedCategory === category
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'text-foreground hover:bg-card'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Threads */}
            <div className="lg:col-span-3">
              {filteredThreads.length > 0 ? (
                <div className="space-y-4">
                  {filteredThreads.map(thread => (
                    <Link key={thread.id} href={`/forum/${thread.id}`}>
                      <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition cursor-pointer">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium mb-2">
                              {thread.category}
                            </div>
                            <h3 className="text-lg font-semibold text-foreground hover:text-primary transition">
                              {thread.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-foreground text-sm mb-4 line-clamp-2">{thread.content}</p>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <img
                              src={thread.authorImage}
                              alt={thread.author}
                              className="w-6 h-6 rounded-full"
                            />
                            <span>{thread.author}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{thread.replies} replies</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{thread.views} views</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card border border-border rounded-lg">
                  <p className="text-muted-foreground">No threads found. Try adjusting your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
