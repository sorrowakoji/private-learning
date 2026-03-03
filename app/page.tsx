'use client';

import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { ArrowRight, BookOpen, Users, TrendingUp } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-semibold mb-6">
            Welcome to EduLearn
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground mb-6">
            Learn from the Best,
            <span className="text-primary"> Grow Your Skills</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Access industry-leading courses in web development, data science, design, and more. Learn at your own pace with expert instructors.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              onClick={() => router.push(user ? '/courses' : '/auth/login')}
            >
              Start Learning <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => router.push('/about')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-foreground">Why Choose EduLearn?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-lg border border-border">
              <BookOpen className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Expert Courses</h3>
              <p className="text-muted-foreground">
                Learn from industry experts with real-world experience in their fields.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-lg border border-border">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Community</h3>
              <p className="text-muted-foreground">
                Connect with thousands of learners and engage in active discussions.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-lg border border-border">
              <TrendingUp className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Track Progress</h3>
              <p className="text-muted-foreground">
                Monitor your learning journey with comprehensive progress tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Career?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of students already learning with EduLearn
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => router.push(user ? '/courses' : '/auth/signup')}
          >
            Get Started Today
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
