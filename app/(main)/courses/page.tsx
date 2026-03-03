'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_COURSES, COURSE_CATEGORIES } from '@/lib/mock-data';
import { Search, Star, Users } from 'lucide-react';

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCourses = useMemo(() => {
    return MOCK_COURSES.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Explore Courses</h1>
          <p className="text-muted-foreground">Find the perfect course to advance your skills</p>
        </div>
      </section>

      {/* Content Section */}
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
                    placeholder="Search courses..."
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
                  {COURSE_CATEGORIES.map(category => (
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

            {/* Courses Grid */}
            <div className="lg:col-span-3">
              {filteredCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredCourses.map(course => (
                    <Link key={course.id} href={`/courses/${course.id}`}>
                      <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition h-full flex flex-col">
                        {/* Thumbnail */}
                        <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold text-foreground">
                            {course.level}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 flex flex-col flex-grow">
                          <p className="text-xs text-muted-foreground mb-2">{course.category}</p>
                          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 flex-grow">
                            {course.title}
                          </h3>
                          
                          <div className="flex items-center gap-1 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium text-foreground">{course.rating}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">({course.reviews})</span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                            <Users className="w-4 h-4" />
                            <span>{course.students.toLocaleString()} students</span>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <span className="font-bold text-primary">${course.price}</span>
                            <Button size="sm">Enroll</Button>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No courses found. Try adjusting your search criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
