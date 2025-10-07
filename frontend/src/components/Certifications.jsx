import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { profileData } from '../mock';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Certifications & <span className="text-blue-400">Achievements</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Professional certifications and industry recognitions demonstrating commitment to cybersecurity excellence.
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {profileData.certifications.map((cert, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                      <Award className="h-6 w-6 text-blue-400" />
                    </div>
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-blue-400 p-2">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                    {cert.name}
                  </h3>
                  
                  <p className="text-blue-300 font-medium mb-3">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-slate-400 text-sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      {cert.date}
                    </div>
                    <Badge variant="outline" className="border-green-500/50 text-green-400 bg-green-500/10 text-xs">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>

                  {cert.description && (
                    <div className="mt-3 pt-3 border-t border-slate-700">
                      <p className="text-xs text-slate-400 mb-2">{cert.description}</p>
                      {cert.highlights && (
                        <ul className="text-xs text-slate-500 space-y-1">
                          {cert.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start">
                              <div className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {cert.credentialId && (
                    <div className="mt-3 pt-3 border-t border-slate-700">
                      <p className="text-xs text-slate-500">
                        Credential ID: <span className="text-slate-400 font-mono">{cert.credentialId}</span>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certification Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 rounded-xl border border-blue-500/20 p-6 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {profileData.certifications.length}
              </div>
              <p className="text-slate-300 font-medium">Active Certifications</p>
              <p className="text-slate-500 text-sm mt-1">Industry recognized</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-xl border border-green-500/20 p-6 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">2025</div>
              <p className="text-slate-300 font-medium">Most Recent</p>
              <p className="text-slate-500 text-sm mt-1">Staying current with trends</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-xl border border-purple-500/20 p-6 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">2</div>
              <p className="text-slate-300 font-medium">Personal Projects</p>
              <p className="text-slate-500 text-sm mt-1">Phishing Detection, ML Models</p>
            </div>
          </div>

          {/* Future Learning Goals */}
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl border border-slate-600 p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Continuous Learning Journey
              </h3>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Committed to staying ahead of the cybersecurity landscape through continuous education and professional development.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-blue-300 mb-4">Ongoing Certifications</h4>
                <ul className="space-y-3">
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>CompTIA Security+ Certification</span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Certified Ethical Hacker (CEH)</span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Cisco Certified Support Technician (CCST)</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-blue-300 mb-4">Learning Focus Areas</h4>
                <ul className="space-y-3">
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                    <span>Advanced Threat Hunting Techniques</span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                    <span>Cloud Security Architecture</span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3"></div>
                    <span>Incident Response Automation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;