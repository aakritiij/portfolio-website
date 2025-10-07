import React, { useState } from 'react';
import { ExternalLink, Github, Code, Shield, Users, Search } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { profileData } from '../mock';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const categories = ['All', 'SOC Operations', 'Identity Management', 'Threat Detection', 'Machine Learning'];
  
  const categoryIcons = {
    "SOC Operations": Users,
    "Identity Management": Code,
    "Threat Detection": Search,
    "Machine Learning": Shield
  };

  const filteredProjects = activeFilter === 'All' 
    ? profileData.projects 
    : profileData.projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Featured <span className="text-blue-400">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A showcase of cybersecurity projects demonstrating practical application of security principles and technical expertise.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? "default" : "outline"}
                size="sm"
                className={`${
                  activeFilter === category
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-blue-400'
                } transition-all duration-200`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const IconComponent = categoryIcons[project.category] || Shield;
              return (
                <Card key={project.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg border border-blue-500/20 mr-4 group-hover:bg-blue-500/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">
                            {project.title}
                          </h3>
                          <Badge variant="secondary" className="bg-slate-700/50 text-slate-300 border-slate-600 text-xs">
                            {project.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="text-slate-400 hover:text-blue-400 p-2">
                          <Github className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-slate-400 hover:text-blue-400 p-2">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start text-slate-300 text-sm">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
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
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl border border-slate-600 p-8 md:p-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                Interested in Collaborating?
              </h3>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                I'm always excited to work on new cybersecurity challenges and contribute to meaningful projects that enhance digital security.
              </p>
              <Button 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;