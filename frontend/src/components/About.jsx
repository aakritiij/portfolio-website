import React from 'react';
import { Shield, Target, Users, Code } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { profileData } from '../mock';

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: "Security-First Mindset",
      description: "Approaching every problem with security considerations at the forefront"
    },
    {
      icon: Target,
      title: "Threat Detection Focus",
      description: "Specialized in identifying and mitigating cybersecurity threats before they impact systems"
    },
    {
      icon: Users,
      title: "SOC Operations",
      description: "Passionate about Security Operations Center workflows and incident response procedures"
    },
    {
      icon: Code,
      title: "Technical Expertise",
      description: "Combining programming skills with cybersecurity knowledge for innovative solutions"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-blue-400">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              {profileData.about}
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {highlights.map((highlight, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/10 rounded-full border border-blue-500/20 mb-4">
                    <highlight.icon className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl border border-slate-600 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  My Mission in Cybersecurity
                </h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  In an increasingly digital world, I believe that cybersecurity is not just about protecting data—it's about safeguarding trust, privacy, and the foundation of our digital society. I'm committed to staying ahead of emerging threats and contributing to the cybersecurity community through continuous learning and innovation.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span>Active learner in emerging cybersecurity trends</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span>Contributor to open-source security projects</span>
                  </div>
                  <div className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span>Advocate for cybersecurity awareness and education</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-600/50">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Current Focus</h4>
                  <p className="text-slate-400 text-sm">
                    Deepening expertise in SOC operations, threat hunting, and incident response while pursuing my Bachelor's in Information Security.
                  </p>
                </div>
                <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-600/50">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Career Goal</h4>
                  <p className="text-slate-400 text-sm">
                    Seeking hands-on experience in cybersecurity roles, particularly in SOC/MDR environments and blue team operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;