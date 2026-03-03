import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users, Award, TrendingUp, Heart, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground mb-6">
            About EduLearn
          </h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Empowering learners worldwide to master in-demand skills and transform their careers.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Mission</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At EduLearn, we believe that quality education should be accessible to everyone, regardless of their background or location. We're committed to democratizing knowledge and helping individuals achieve their full potential through online learning.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our platform brings together world-class instructors and passionate learners to create an environment where growth is possible. We focus on practical skills that matter in today's job market.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">200+</div>
                <div className="text-sm text-muted-foreground">Expert Courses</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">150+</div>
                <div className="text-sm text-muted-foreground">Instructors</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="text-3xl font-bold text-primary">4.8</div>
                  <Star className="w-8 h-8 text-primary fill-primary" />
                </div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Community</h3>
              <p className="text-muted-foreground">We foster an inclusive learning environment where every voice matters.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Excellence</h3>
              <p className="text-muted-foreground">We maintain the highest standards in content quality and instruction.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Impact</h3>
              <p className="text-muted-foreground">We measure success by the growth and achievements of our learners.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Passion</h3>
              <p className="text-muted-foreground">We're passionate about making education engaging and meaningful.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Founder & CEO',
                image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
              },
              {
                name: 'Mike Chen',
                role: 'Head of Curriculum',
                image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
              },
              {
                name: 'Emma Wilson',
                role: 'Community Manager',
                image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
              },
            ].map((member) => (
              <div key={member.name} className="bg-card border border-border rounded-lg p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Learning?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join our community of learners and transform your future today.
          </p>
          <Link href="/courses">
            <Button size="lg" variant="secondary">
              Explore Courses
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
