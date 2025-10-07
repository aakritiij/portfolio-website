// Mock data for Aakriti Jaketia's Cybersecurity Portfolio

export const profileData = {
  name: "Aakriti Jaketia",
  headline: "Information Security Student | Aspiring Cybersecurity Professional",
  subheadline: "SOC & Threat Detection Enthusiast",
  location: "Chandigarh, India",
  email: "aakritijaketia.9@gmail.com",
  phone: "9462653990",
  linkedin: "https://www.linkedin.com/in/aakritijaketia",
  
  summary: "A Bachelor of Engineering student specializing in Information Security, passionate about building safer digital systems and defending organizations against evolving threats. My interests span network security, SOC operations, threat detection, IAM, and incident response.",
  
  about: "Driven by curiosity and a passion for cybersecurity, I'm currently pursuing my Bachelor's in Computer Science with a specialization in Information Security. I thrive on understanding how digital threats evolve and how we can build robust defenses against them. My goal is to contribute to the cybersecurity community by applying both technical skills and analytical thinking to solve complex security challenges.",
  
  skills: [
    { category: "Programming", items: ["Python", "SQL", "Bash Scripting"] },
    { category: "Cybersecurity", items: ["Network Security", "Threat Detection", "IAM", "Incident Response", "SOC Operations"] },
    { category: "Tools & Technologies", items: ["Wireshark", "Nmap", "Burp Suite", "Splunk", "Microsoft Defender", "TensorFlow", "Scikit-learn"] },
    { category: "Frameworks", items: ["NIST Cybersecurity Framework", "ISO 27001", "OWASP", "OAuth 2.0", "SAML"] }
  ],
  
  projects: [
    {
      id: 1,
      title: "Network Vulnerability Scanner",
      description: "Developed a Python-based network scanner that identifies open ports, services, and potential vulnerabilities in network infrastructure.",
      technologies: ["Python", "Nmap", "Socket Programming", "Threat Intelligence APIs"],
      highlights: [
        "Automated scanning of 1000+ network endpoints",
        "Integration with CVE database for vulnerability assessment",
        "Real-time reporting with risk prioritization"
      ],
      category: "Security Tools"
    },
    {
      id: 2,
      title: "SOC Incident Response Automation",
      description: "Created an automated incident response system that classifies security alerts and initiates appropriate response procedures.",
      technologies: ["Python", "JSON", "API Integration", "Log Analysis"],
      highlights: [
        "Reduced false positive alerts by 40%",
        "Automated tier-1 SOC analyst tasks",
        "Integration with SIEM platforms"
      ],
      category: "SOC Operations"
    },
    {
      id: 3,
      title: "IAM Access Review Dashboard",
      description: "Built a comprehensive dashboard for reviewing user access rights and identifying potential privilege escalation risks.",
      technologies: ["Python", "React", "REST APIs", "Active Directory"],
      highlights: [
        "Visualized access patterns for 500+ users",
        "Automated detection of dormant accounts",
        "Risk-based access recommendations"
      ],
      category: "Identity Management"
    },
    {
      id: 4,
      title: "Phishing Detection System",
      description: "Machine learning model to detect phishing emails using natural language processing and URL analysis.",
      technologies: ["Python", "Machine Learning", "NLP", "Email Security APIs"],
      highlights: [
        "95% accuracy in phishing detection",
        "Real-time email scanning capabilities",
        "Integration with email security gateways"
      ],
      category: "Threat Detection"
    }
  ],
  
  certifications: [
    {
      name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
      issuer: "Microsoft",
      date: "2024",
      credentialId: "SC-900"
    },
    {
      name: "Tata Group - Cybersecurity Analyst Job Simulation",
      issuer: "Tata Group",
      date: "2024",
      credentialId: "TATA-CS-001"
    },
    {
      name: "Mastercard - Cybersecurity Job Simulation",
      issuer: "Mastercard",
      date: "2024",
      credentialId: "MC-CS-001"
    },
    {
      name: "Data Science Foundation",
      issuer: "Professional Certification Body",
      date: "2023",
      credentialId: "DSF-2023"
    },
    {
      name: "Data Science with Python",
      issuer: "Professional Certification Body",
      date: "2023",
      credentialId: "DSP-2023"
    }
  ],
  
  education: [
    {
      degree: "Bachelor of Engineering - BE",
      field: "Computer Science Specialization in Information Security",
      institution: "Chandigarh University",
      duration: "August 2023 - May 2027",
      location: "Chandigarh, India"
    },
    {
      degree: "Class XII - CBSE",
      field: "Mathematics and Informatics Practices",
      institution: "The Aditya Birla Public School",
      duration: "April 2022 - May 2023",
      location: "India"
    }
  ]
};

export const contactFormData = {
  subjects: [
    "Job Opportunity",
    "Collaboration Inquiry", 
    "Mentorship Request",
    "Project Discussion",
    "General Inquiry"
  ]
};