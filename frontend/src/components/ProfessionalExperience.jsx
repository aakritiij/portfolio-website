import React from 'react';
import { Briefcase, Calendar, Award, ExternalLink, Building } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { profileData } from '../mock';

const ProfessionalExperience = () => {
  return (
    <section id="professional-experience" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Professional <span className="text-blue-400">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Hands-on experience gained through industry-leading virtual job simulations and professional development programs.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-400"></div>

            <div className="space-y-12">
              {profileData.professionalExperience.map((experience, index) => (
                <div key={experience.id} className="relative">
                  {/* Timeline Node */}
                  <div className="absolute left-2 md:left-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900"></div>

                  {/* Experience Card */}
                  <div className="ml-12 md:ml-20">
                    <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 group">
                      <CardContent className="p-8">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                          <div className="flex-1">
                            <div className="flex items-center mb-4">
                              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg border border-blue-500/20 mr-4 group-hover:bg-blue-500/20 transition-colors">
                                <Briefcase className="h-6 w-6 text-blue-400" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white mb-1">
                                  {experience.title}
                                </h3>
                                <div className="flex items-center text-blue-300 font-medium">
                                  <Building className="h-4 w-4 mr-2" />
                                  {experience.company}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col lg:items-end mt-4 lg:mt-0">
                            <Badge 
                              variant="default"
                              className="bg-green-500/20 text-green-400 border-green-500/50 mb-2"
                            >
                              {experience.type}
                            </Badge>
                            <div className="flex items-center text-slate-400 text-sm">
                              <Calendar className="h-4 w-4 mr-2" />
                              {experience.date}
                            </div>
                          </div>
                        </div>

                        {/* Focus Area */}
                        <div className="mb-6">
                          <Badge variant="outline" className="border-cyan-500/50 text-cyan-300 bg-cyan-500/10">
                            Focus: {experience.focus}
                          </Badge>
                        </div>

                        {/* Description */}
                        <p className="text-slate-300 mb-6 leading-relaxed">
                          {experience.description}
                        </p>

                        {/* Key Achievements */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
                            Key Achievements
                          </h4>
                          <ul className="grid md:grid-cols-2 gap-2">
                            {experience.highlights.map((highlight, index) => (
                              <li key={index} className="flex items-start text-slate-300 text-sm">
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
                            Technologies & Skills Applied
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {experience.technologies.map((tech, index) => (
                              <Badge 
                                key={index}
                                variant="outline" 
                                className="border-slate-600 text-slate-300 hover:border-blue-400/50 hover:text-blue-300 transition-colors text-xs"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Credential */}
                        {experience.credentialId && (
                          <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                            <div className="flex items-center text-slate-500 text-sm">
                              <Award className="h-4 w-4 mr-2" />
                              Credential ID: <span className="text-slate-400 font-mono ml-1">{experience.credentialId}</span>
                            </div>
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-blue-400 p-2">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Summary Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 rounded-xl border border-blue-500/20 p-6 text-center">
              <Briefcase className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Virtual Simulations</h4>
              <p className="text-slate-400 text-sm">
                Real-world cybersecurity scenarios with industry-leading companies
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-xl border border-green-500/20 p-6 text-center">
              <Award className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Practical Skills</h4>
              <p className="text-slate-400 text-sm">
                Applied IAM, risk assessment, and security enhancement techniques
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-xl border border-purple-500/20 p-6 text-center">
              <Building className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Industry Exposure</h4>
              <p className="text-slate-400 text-sm">
                Experience with enterprise-level cybersecurity challenges and solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalExperience;