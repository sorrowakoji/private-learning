'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MOCK_COURSES, MOCK_LESSONS } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { Star, Users, Clock, Award } from 'lucide-react';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const { user, enrollCourse, isEnrolled } = useAuth();

  const course = MOCK_COURSES.find(c => c.id === courseId);
  const lessons = MOCK_LESSONS.filter(l => course?.lessons.includes(l.id));

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Course not found</h1>
          <Link href="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);

  const handleEnroll = () => {
    if (user) {
      enrollCourse(course.id);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4">
                {course.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">{course.rating}</span>
                  <span className="text-muted-foreground">({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">{course.duration}</span>
                </div>
              </div>

              <div className="flex gap-4 flex-wrap">
                {user && !enrolled ? (
                  <Button size="lg" onClick={handleEnroll}>
                    Enroll Now - ${course.price}
                  </Button>
                ) : enrolled ? (
                  <Link href={`/courses/${course.id}/lessons/${lessons[0]?.id}`}>
                    <Button size="lg" variant="default">
                      Continue Learning
                    </Button>
                  </Link>
                ) : (
                  <Link href="/auth/signup">
                    <Button size="lg">
                      Sign Up to Enroll - ${course.price}
                    </Button>
                  </Link>
                )}
                <Button size="lg" variant="outline">
                  Preview Course
                </Button>
              </div>
            </div>

            {/* Thumbnail */}
            <div>
              <img
                src={course.thumbnail}
                alt={course.title}
                className="rounded-lg w-full h-80 object-cover border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Course Info */}
            <div className="md:col-span-2">
              {/* Instructor */}
              <div className="bg-card border border-border rounded-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">About the Instructor</h2>
                <div className="flex gap-6 items-center">
                  <img
                    src={course.instructorImage}
                    alt={course.instructor}
                    className="w-20 h-20 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{course.instructor}</h3>
                    <p className="text-muted-foreground">Expert instructor with years of industry experience</p>
                  </div>
                </div>
              </div>

              {/* What You'll Learn */}
              <div className="bg-card border border-border rounded-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">What You'll Learn</h2>
                <ul className="space-y-3">
                  {[
                    'Master core concepts and best practices',
                    'Build real-world projects from scratch',
                    'Learn industry-standard tools and frameworks',
                    'Get personalized feedback and guidance',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <Award className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Content */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Course Content</h2>
                <div className="space-y-3">
                  {lessons.map((lesson, i) => (
                    <div key={lesson.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border/50 hover:border-primary/50 transition">
                      <div>
                        <p className="text-sm text-muted-foreground">Lesson {i + 1}</p>
                        <p className="font-medium text-foreground">{lesson.title}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card border border-border rounded-lg p-8 sticky top-24">
                <div className="text-center mb-8">
                  <div className="text-4xl font-bold text-primary mb-2">${course.price}</div>
                  <p className="text-muted-foreground mb-6">One-time payment, lifetime access</p>
                </div>

                {user && !enrolled ? (
                  <Button className="w-full mb-4" size="lg" onClick={handleEnroll}>
                    Enroll Now
                  </Button>
                ) : enrolled ? (
                  <Link href={`/courses/${course.id}/lessons/${lessons[0]?.id}`} className="block">
                    <Button className="w-full mb-4" size="lg" variant="default">
                      Go to Course
                    </Button>
                  </Link>
                ) : (
                  <Link href="/auth/signup" className="block">
                    <Button className="w-full mb-4" size="lg">
                      Sign Up to Enroll
                    </Button>
                  </Link>
                )}
                <Button className="w-full" variant="outline">
                  Add to Wishlist
                </Button>

                <div className="mt-8 space-y-4 border-t border-border pt-8">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Level</p>
                    <p className="font-medium text-foreground">{course.level}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Duration</p>
                    <p className="font-medium text-foreground">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Students</p>
                    <p className="font-medium text-foreground">{course.students.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Rating</p>
                    <p className="font-medium text-foreground flex items-center gap-1">
                      {course.rating} <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
