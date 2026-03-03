'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MOCK_COURSES, MOCK_LESSONS } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function LessonPage() {
  const params = useParams();
  const courseId = params.id as string;
  const lessonId = params.lessonId as string;

  const course = MOCK_COURSES.find(c => c.id === courseId);
  const lesson = MOCK_LESSONS.find(l => l.id === lessonId);
  const { user, isEnrolled } = useAuth();

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Lesson not found</h1>
          <Link href="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Check if user is enrolled
  if (!isEnrolled(courseId)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Enroll to Access</h1>
          <p className="text-muted-foreground mb-6">You need to enroll in this course to access the lessons.</p>
          <Link href={`/courses/${courseId}`}>
            <Button>Enroll Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  const lessons = MOCK_LESSONS.filter(l => course.lessons.includes(l.id)).sort((a, b) => a.order - b.order);
  const currentIndex = lessons.findIndex(l => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-6 p-4 sm:p-6 lg:p-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Video Player */}
            <div className="bg-black rounded-lg overflow-hidden mb-8 aspect-video">
              <iframe
                src={lesson.videoUrl}
                className="w-full h-full"
                allowFullScreen
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>

            {/* Lesson Info */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Lesson {lesson.order} of {lessons.length}</p>
                  <h1 className="text-3xl font-bold text-foreground">{lesson.title}</h1>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground mb-2">Duration</div>
                  <div className="font-semibold text-foreground">{lesson.duration}</div>
                </div>
              </div>
            </div>

            {/* Lesson Content */}
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">About This Lesson</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{lesson.content}</p>

              <div className="bg-background border border-border/50 rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-3">Key Topics Covered</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Core concepts and theory</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Practical examples and use cases</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Best practices and tips</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-4 justify-between">
              {prevLesson ? (
                <Link href={`/courses/${courseId}/lessons/${prevLesson.id}`}>
                  <Button variant="outline" className="gap-2">
                    <ChevronLeft className="w-4 h-4" />
                    Previous Lesson
                  </Button>
                </Link>
              ) : (
                <div />
              )}
              {nextLesson ? (
                <Link href={`/courses/${courseId}/lessons/${nextLesson.id}`}>
                  <Button className="gap-2">
                    Next Lesson
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Link href={`/courses/${courseId}`}>
                  <Button>Back to Course</Button>
                </Link>
              )}
            </div>
          </div>

          {/* Sidebar - Course Progress */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Course Progress</h3>
              
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Overall</span>
                  <span>{Math.round((currentIndex / lessons.length) * 100)}%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${(currentIndex / lessons.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Lessons List */}
              <div className="space-y-2 mb-6">
                <p className="text-sm font-semibold text-foreground">Lessons</p>
                {lessons.map((l, idx) => (
                  <Link
                    key={l.id}
                    href={`/courses/${courseId}/lessons/${l.id}`}
                    className={`block p-3 rounded-lg transition ${
                      l.id === lessonId
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background hover:bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm font-medium">Lesson {idx + 1}</p>
                    <p className="text-xs opacity-80 line-clamp-1">{l.title}</p>
                  </Link>
                ))}
              </div>

              {/* Resources */}
              <div className="border-t border-border pt-6">
                <p className="text-sm font-semibold text-foreground mb-3">Resources</p>
                <Button variant="outline" className="w-full mb-2" size="sm">
                  Download Slides
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  Download Resources
                </Button>
              </div>

              {/* Quiz Button */}
              <div className="border-t border-border pt-6 mt-6">
                <Link href={`/quiz/${course.id}`} className="block">
                  <Button className="w-full">Take Quiz</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
