import React from 'react';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { profileData } from '../mock';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Educational <span className="text-blue-400">Background</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Academic foundation in computer science and information security, building the theoretical knowledge to support practical cybersecurity expertise.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-400"></div>

            <div className="space-y-8">
              {profileData.education.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Timeline Node */}
                  <div className="absolute left-2 md:left-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900"></div>

                  {/* Education Card */}
                  <div className="ml-12 md:ml-20">
                    <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
                      <CardContent className="p-8">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                          <div className="flex-1">
                            <div className="flex items-center mb-3">
                              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg border border-blue-500/20 mr-4">
                                <GraduationCap className="h-6 w-6 text-blue-400" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white">
                                  {edu.degree}
                                </h3>
                                <p className="text-blue-300 font-medium">
                                  {edu.field}
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col md:items-end mt-4 md:mt-0">
                            <Badge 
                              variant={index === 0 ? "default" : "secondary"}
                              className={index === 0 
                                ? "bg-green-500/20 text-green-400 border-green-500/50" 
                                : "bg-slate-700/50 text-slate-300 border-slate-600"
                              }
                            >
                              {index === 0 ? "In Progress" : "Completed"}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 text-slate-300">
                          <div className="flex items-center">
                            <BookOpen className="h-4 w-4 text-blue-400 mr-2" />
                            <span className="font-medium">{edu.institution}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-blue-400 mr-2" />
                            <span>{edu.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 text-blue-400 mr-2" />
                            <span>{edu.location}</span>
                          </div>
                        </div>

                        {/* Additional info for current education */}
                        {index === 0 && (
                          <div className="mt-6 pt-6 border-t border-slate-700">
                            <h4 className="text-lg font-semibold text-white mb-3">
                              Specialization Focus
                            </h4>
                            <div className="grid md:grid-cols-2 gap-4">
                              <ul className="space-y-2">
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3"></div>
                                  Network Security & Protocols
                                </li>
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3"></div>
                                  Cryptography & Data Protection
                                </li>
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3"></div>
                                  Digital Forensics & Investigation
                                </li>
                              </ul>
                              <ul className="space-y-2">
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                                  Ethical Hacking & Penetration Testing
                                </li>
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                                  Security Operations & Incident Response
                                </li>
                                <li className="flex items-start text-slate-300 text-sm">
                                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                                  Risk Assessment & Compliance
                                </li>
                              </ul>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Achievements */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 rounded-xl border border-blue-500/20 p-6 text-center">
              <BookOpen className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Specialized Program</h4>
              <p className="text-slate-400 text-sm">
                Information Security specialization within Computer Science curriculum
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-xl border border-green-500/20 p-6 text-center">
              <GraduationCap className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Academic Excellence</h4>
              <p className="text-slate-400 text-sm">
                Strong foundation in both theoretical concepts and practical applications
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-xl border border-purple-500/20 p-6 text-center">
              <Calendar className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Graduation Timeline</h4>
              <p className="text-slate-400 text-sm">
                Expected graduation in May 2027 with comprehensive cybersecurity knowledge
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;