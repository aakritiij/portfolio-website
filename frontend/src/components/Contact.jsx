import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, MessageSquare } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';
import { profileData, contactFormData } from '../mock';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (value) => {
    setFormData({
      ...formData,
      subject: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    if (formData.name && formData.email && formData.subject && formData.message) {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon!",
        duration: 5000,
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } else {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send your message.",
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: profileData.email,
      href: `mailto:${profileData.email}`,
      color: "text-blue-400"
    },
    {
      icon: Phone,
      label: "Phone",
      value: profileData.phone,
      href: `tel:${profileData.phone}`,
      color: "text-green-400"
    },
    {
      icon: MapPin,
      label: "Location",
      value: profileData.location,
      href: "#",
      color: "text-purple-400"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: profileData.linkedin,
      color: "text-blue-500"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "#",
      color: "text-slate-400"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get In <span className="text-blue-400">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Ready to discuss cybersecurity opportunities, collaborate on projects, or just connect? I'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">
                Let's Connect
              </h3>
              
              {/* Contact Methods */}
              <div className="space-y-6 mb-8">
                {contactMethods.map((method, index) => (
                  <a 
                    key={index}
                    href={method.href}
                    className="flex items-center p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:bg-slate-800/70 hover:border-blue-500/50 transition-all duration-300 group"
                  >
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-slate-700/50 rounded-lg border border-slate-600 mr-4 group-hover:border-blue-500/50 transition-colors`}>
                      <method.icon className={`h-6 w-6 ${method.color}`} />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">{method.label}</p>
                      <p className="text-white font-medium">{method.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">
                  Follow Me
                </h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center w-12 h-12 bg-slate-800/50 rounded-lg border border-slate-700 ${social.color} hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300`}
                    >
                      <social.icon className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Resume Download */}
              <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/5 rounded-xl border border-blue-500/20 p-6">
                <h4 className="text-lg font-semibold text-white mb-3">
                  Download My Resume
                </h4>
                <p className="text-slate-400 text-sm mb-4">
                  Get a comprehensive overview of my skills, experience, and achievements in cybersecurity.
                </p>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    // Mock resume download
                    const link = document.createElement('a');
                    link.href = '#';
                    link.download = 'Aakriti_Jaketia_Resume.pdf';
                    link.click();
                    
                    toast({
                      title: "Resume Download",
                      description: "Resume download started successfully!",
                      duration: 3000,
                    });
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Send Me a Message
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-slate-300 mb-2 block">
                          Your Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-400 focus:ring-blue-400/20"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email" className="text-slate-300 mb-2 block">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-400 focus:ring-blue-400/20"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-slate-300 mb-2 block">
                        Subject *
                      </Label>
                      <Select onValueChange={handleSelectChange} required>
                        <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white focus:border-blue-400 focus:ring-blue-400/20">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          {contactFormData.subjects.map((subject, index) => (
                            <SelectItem key={index} value={subject} className="text-white hover:bg-slate-700">
                              {subject}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-slate-300 mb-2 block">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about your project or inquiry..."
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-400 focus:ring-blue-400/20 resize-none"
                        required
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg transition-all duration-200 transform hover:scale-[1.02]"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;