'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { MOCK_COURSES } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BarChart3, TrendingUp, Award, Clock } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();

  if (!user) {
    router.push('/auth/login');
    return null;
  }

  const enrolledCourses = MOCK_COURSES.filter(c => user.enrolledCourses.includes(c.id));
  const completedQuizzes = Object.keys(user.completedQuizzes).length;
  const totalLearningHours = enrolledCourses.length * 8; // Assume 8 hours per course

  const getAverageScore = () => {
    if (completedQuizzes === 0) return 0;
    const scores = Object.values(user.completedQuizzes);
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    return Math.round(average);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
              <p className="opacity-90">Continue your learning journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Enrolled Courses</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{enrolledCourses.length}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-primary/20" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Quizzes Completed</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{completedQuizzes}</p>
                </div>
                <Award className="w-10 h-10 text-primary/20" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Average Score</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{getAverageScore()}%</p>
                </div>
                <BarChart3 className="w-10 h-10 text-primary/20" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Learning Hours</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{totalLearningHours}h</p>
                </div>
                <Clock className="w-10 h-10 text-primary/20" />
              </div>
            </div>
          </div>

          {/* Enrolled Courses Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Your Courses</h2>
              <Link href="/courses">
                <Button variant="outline">Explore More</Button>
              </Link>
            </div>

            {enrolledCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolledCourses.map(course => {
                  const firstLesson = course.lessons[0];
                  return (
                    <div key={course.id} className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition">
                      <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">By {course.instructor}</p>
                        
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Progress</span>
                            <span>25%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: '25%' }} />
                          </div>
                        </div>

                        <Link href={`/courses/${course.id}/lessons/${firstLesson}`}>
                          <Button className="w-full" size="sm">
                            Continue Learning
                          </Button>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <p className="text-muted-foreground mb-4">You haven't enrolled in any courses yet</p>
                <Link href="/courses">
                  <Button>Explore Courses</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Quiz Performance */}
          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Quiz Performance</h2>
            {completedQuizzes > 0 ? (
              <div className="space-y-4">
                {Object.entries(user.completedQuizzes).map(([quizId, score]) => (
                  <div key={quizId} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border/50">
                    <div>
                      <p className="font-medium text-foreground">Quiz {quizId}</p>
                      <p className="text-sm text-muted-foreground">Completed</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{Math.round(score)}%</p>
                      <p className="text-xs text-muted-foreground">{score >= 70 ? '✓ Passed' : '✗ Retake'}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No quizzes completed yet</p>
                <Link href="/courses">
                  <Button variant="outline">Start a Course</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
