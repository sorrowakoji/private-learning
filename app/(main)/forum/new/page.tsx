'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FORUM_CATEGORIES } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';

export default function NewThreadPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Login Required</h1>
          <p className="text-muted-foreground mb-6">You need to be logged in to create a new thread.</p>
          <Link href="/auth/login">
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would create a new thread in the database
    console.log('New thread:', formData);
    router.push('/forum');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-card border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/forum" className="text-primary hover:underline text-sm mb-4 inline-block">
            ← Back to Forum
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Create New Thread</h1>
          <p className="text-muted-foreground mt-2">Share your question or start a discussion</p>
        </div>
      </section>

      {/* Form */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {FORUM_CATEGORIES.filter(c => c !== 'All').map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Thread Title
                </label>
                <Input
                  type="text"
                  name="title"
                  placeholder="What's your question or topic?"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Be descriptive and specific to help others understand your question
                </p>
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  name="content"
                  placeholder="Provide more details about your question or topic..."
                  value={formData.content}
                  onChange={handleChange}
                  rows={10}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  You can use markdown to format your text
                </p>
              </div>

              {/* Guidelines */}
              <div className="bg-background border border-border/50 rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-2">Forum Guidelines</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Be respectful and professional in your posts</li>
                  <li>• Search for existing threads before posting</li>
                  <li>• Provide relevant details and code examples when applicable</li>
                  <li>• No spam, self-promotion, or off-topic content</li>
                </ul>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <Button type="submit" disabled={!formData.title || !formData.content || isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Thread'}
                </Button>
                <Link href="/forum">
                  <Button variant="outline">Cancel</Button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
