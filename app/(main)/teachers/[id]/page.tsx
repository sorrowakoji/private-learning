'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MOCK_TEACHERS, MOCK_COURSES } from '@/lib/mock-data';
import { Star, Users, Award, BookOpen, Clock, ArrowRight } from 'lucide-react';

export default function TeacherDetailPage() {
  const params = useParams();
  const teacherId = params.id as string;
  const teacher = MOCK_TEACHERS.find(t => t.id === teacherId);

  if (!teacher) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Instructor not found</h1>
          <Link href="/teachers">
            <Button>Back to Instructors</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get courses taught by this instructor
  const instructorCourses = MOCK_COURSES.filter(course => course.instructor === teacher.name);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 border-b border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 items-start">
            {/* Profile Image */}
            <div>
              <div className="relative">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full rounded-lg border border-border aspect-square object-cover"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-full p-4 border border-primary">
                  <Star className="w-6 h-6 fill-current" />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="md:col-span-2">
              <div className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4">
                {teacher.specialty}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{teacher.name}</h1>
              <p className="text-xl text-muted-foreground mb-6">{teacher.title}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Courses</p>
                  <p className="text-2xl font-bold text-foreground">{teacher.courses}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Students</p>
                  <p className="text-2xl font-bold text-foreground">{(teacher.students / 1000).toFixed(1)}k</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Rating</p>
                  <p className="text-2xl font-bold text-foreground">{teacher.rating}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Experience</p>
                  <p className="text-lg font-bold text-foreground">{teacher.experience}</p>
                </div>
              </div>

              <p className="text-lg text-foreground/90 leading-relaxed">{teacher.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Expertise Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8">Areas of Expertise</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {teacher.expertise.map((skill, idx) => (
                <div key={idx} className="bg-card border border-border rounded-lg p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">{skill.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{skill}</h3>
                    <p className="text-sm text-muted-foreground">Expert level proficiency</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Teaching Philosophy */}
          <section className="mb-16 bg-primary/5 border border-border rounded-lg p-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Teaching Philosophy</h2>
            <p className="text-lg text-foreground/80 mb-4">
              I believe in making complex topics simple and engaging. My courses are designed to help you not just understand the theory, but apply it practically in real-world scenarios. With a hands-on approach and years of industry experience, I'm committed to helping you achieve your learning goals.
            </p>
            <p className="text-lg text-foreground/80">
              Whether you're a complete beginner or looking to advance your skills, I create an inclusive learning environment where every student can thrive. Let's learn together!
            </p>
          </section>

          {/* Courses Section */}
          <section>
            <h2 className="text-3xl font-bold text-foreground mb-8">Courses by {teacher.name.split(' ')[0]}</h2>
            
            {instructorCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {instructorCourses.map(course => (
                  <div key={course.id} className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition">
                    {/* Course Image */}
                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/10 overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>

                    {/* Course Info */}
                    <div className="p-6">
                      <div className="inline-block px-2 py-1 bg-primary/20 text-primary rounded text-xs font-medium mb-3">
                        {course.category}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{course.title}</h3>
                      <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{course.description}</p>

                      {/* Stats */}
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="font-semibold text-foreground">{course.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{(course.students / 1000).toFixed(0)}k</span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-primary">${course.price}</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                        <Link href={`/courses/${course.id}`}>
                          <Button size="sm" variant="default">
                            View Course <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card border border-border rounded-lg">
                <p className="text-muted-foreground">No courses published yet.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
