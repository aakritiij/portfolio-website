import React from 'react';
import { Code, Shield, Database, Network, Terminal } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { profileData } from '../mock';

const Skills = () => {
  const skillIcons = {
    "Programming": Code,
    "Cybersecurity": Shield,
    "Tools & Technologies": Terminal,
    "Frameworks": Database
  };

  return (
    <section id="skills" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technical <span className="text-blue-400">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A comprehensive set of technical skills focused on cybersecurity, programming, and security operations.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {profileData.skills.map((skillCategory, index) => {
              const IconComponent = skillIcons[skillCategory.category] || Network;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg border border-blue-500/20 mr-4">
                        <IconComponent className="h-6 w-6 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {skillCategory.category}
                      </h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      {skillCategory.items.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          variant="secondary" 
                          className="bg-slate-700/50 text-slate-200 border-slate-600 hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-200 px-3 py-1"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Skills Info */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 rounded-xl border border-blue-500/20 p-6 text-center">
              <Shield className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Security Focus</h4>
              <p className="text-slate-400 text-sm">
                Specializing in defensive security operations and threat mitigation strategies
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-xl border border-cyan-500/20 p-6 text-center">
              <Code className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Development</h4>
              <p className="text-slate-400 text-sm">
                Building security tools and automation scripts to enhance SOC operations
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-500/10 to-slate-600/5 rounded-xl border border-slate-500/20 p-6 text-center">
              <Terminal className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Analysis</h4>
              <p className="text-slate-400 text-sm">
                Proficient in log analysis, incident investigation, and threat hunting techniques
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;