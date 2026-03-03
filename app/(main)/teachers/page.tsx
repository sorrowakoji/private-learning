'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_TEACHERS, TEACHER_SPECIALTIES } from '@/lib/mock-data';
import { Search, Star, Users, Award, BookOpen } from 'lucide-react';

export default function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const filteredTeachers = useMemo(() => {
    if (!MOCK_TEACHERS || !Array.isArray(MOCK_TEACHERS)) {
      return [];
    }
    return MOCK_TEACHERS.filter(teacher => {
      const matchesSearch = 
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (teacher.expertise && teacher.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase())));
      
      const matchesSpecialty = selectedSpecialty === 'All' || teacher.specialty === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [searchTerm, selectedSpecialty]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Meet Our Instructors</h1>
          <p className="text-muted-foreground">Learn from industry experts and passionate educators</p>
        </div>
      </section>

      {/* Schedule Table Section */}
      {MOCK_TEACHERS && MOCK_TEACHERS.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">Teacher Schedule</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-background">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Time Slot</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Monday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Tuesday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Wednesday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Thursday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Friday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Saturday</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Sunday</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-background/50">
                  <td className="py-3 px-4 font-medium text-foreground">9:00 AM - 11:00 AM</td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Sarah J.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Alex R.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Emma W.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Mike C.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Sarah J.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Lisa P.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Alex R.</span></td>
                </tr>
                <tr className="border-b border-border hover:bg-background/50">
                  <td className="py-3 px-4 font-medium text-foreground">1:00 PM - 3:00 PM</td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Emma W.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Mike C.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Sarah J.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Alex R.</span></td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">David K.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Lisa P.</span></td>
                </tr>
                <tr className="border-b border-border hover:bg-background/50">
                  <td className="py-3 px-4 font-medium text-foreground">3:00 PM - 5:00 PM</td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Lisa P.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Mike C.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Sarah J.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">Mike C.</span></td>
                  <td className="py-3 px-4"><span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded text-sm font-medium">Emma W.</span></td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                </tr>
                <tr className="border-b border-border hover:bg-background/50">
                  <td className="py-3 px-4 font-medium text-foreground">7:00 PM - 9:00 PM</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4"><span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded text-sm font-medium">David K.</span></td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Content Section */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8 max-w-sm">
            <h3 className="font-semibold text-foreground mb-4">Search Teachers</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search teachers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Teachers Grid */}
          <div>
            {filteredTeachers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTeachers.map(teacher => (
                    <div key={teacher.id} className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition flex flex-col">
                      {/* Header with Image and Quick Info */}
                      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/10">
                        <img
                          src={teacher.image}
                          alt={teacher.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-grow">
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {teacher.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">{teacher.title}</p>

                        {/* Bio */}
                        <p className="text-sm text-foreground/80 mb-4 line-clamp-2 flex-grow">
                          {teacher.bio}
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3 mb-4 py-3 border-y border-border">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-1">
                              <BookOpen className="w-4 h-4 text-primary" />
                            </div>
                            <p className="text-xs text-muted-foreground">Courses</p>
                            <p className="font-semibold text-foreground">{teacher.courses}</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-1">
                              <Users className="w-4 h-4 text-accent" />
                            </div>
                            <p className="text-xs text-muted-foreground">Students</p>
                            <p className="font-semibold text-foreground">{(teacher.students / 1000).toFixed(1)}k</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            </div>
                            <p className="text-xs text-muted-foreground">Rating</p>
                            <p className="font-semibold text-foreground">{teacher.rating}</p>
                          </div>
                        </div>

                        {/* Experience and Expertise */}
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Award className="w-4 h-4 text-primary" />
                            <span className="text-xs font-semibold text-foreground">{teacher.experience} experience</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {teacher.expertise.slice(0, 3).map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                                {skill}
                              </span>
                            ))}
                            {teacher.expertise.length > 3 && (
                              <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                                +{teacher.expertise.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action Button */}
                        <Link href={`/teachers/${teacher.id}`} className="w-full">
                          <Button className="w-full">View Profile</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No instructors found. Try adjusting your search criteria.</p>
                </div>
              )}
          </div>
        </div>
      </div>
    </main>
  );
}
