import certMCROX0VZ80UD from '../assets/certificates/Coursera MCROX0VZ80UD.pdf';
import certQCL4TA4CF3UD from '../assets/certificates/Coursera QCL4TA4CF3UD.pdf';
import certUQRFT1CUBLZT from '../assets/certificates/Coursera UQRFT1CUBLZT.pdf';
import certZ73DSE1VQ5LU from '../assets/certificates/Coursera Z73DSE1VQ5LU.pdf';
import downloadPdf from '../assets/certificates/download.pdf';

export const content = {
  header: {
    logo: "SB",
    navLinks: [
      { name: "About", href: "#about" },
      { name: "Experience", href: "#experience" },
      { name: "Projects", href: "#projects" },
      { name: "Skills", href: "#skills" },
      { name: "Certifications", href: "#certifications" },
      { name: "Contact", href: "#contact" },
    ],
    availability: "Available for full-time roles & internships",
  },
  hero: {
    name: "SUJAL BAKULI",
    subtitle: "SOC Monitoring, VAPT, GRC",
    intro: "Cybersecurity graduate with a foundation in defensive monitoring, offensive security testing, and security governance.",
    location: "Kolkata, West Bengal, India",
    email: "sujalbakuli14@gmail.com",
    phone: "+91 9123348126",
  },
  about: {
    title: "ABOUT",
    paragraph: "Cybersecurity graduate (B.Tech in Cybersecurity) with a combined foundation in defensive monitoring, offensive security testing, and security fundamentals. Experienced in vulnerability assessment and web and network testing, and building SOC skills in log analysis and alert investigation on SIEM platforms. Known for a risk-focused approach, clear documentation, and strong analytical thinking.",
    focusTags: ["SOC OPERATIONS", "VAPT", "GRC"],
  },
  experience: {
    title: "EXPERIENCE",
    items: [
      {
        title: "Cyber Security Intern (Virtual)",
        company: "ShadowFox",
        date: "AUGUST 2025",
        bullets: [
          "Performed hands-on VAPT tasks, identifying and testing vulnerabilities in guided lab environments.",
          "Solved guided security challenge rooms, strengthening practical problem-solving and attack-path analysis.",
          "Gained exposure to SOC workflows, including alert review and incident analysis fundamentals.",
        ],
      },
    ],
  },
  projects: {
    title: "PROJECTS",
    items: [
      {
        id: "01",
        title: "AI-Based Phishing Website Detection",
        description: "Phishing detection system that classifies URLs using ML models, heuristic rule engines, DNS/WHOIS intelligence, and reputation checks. Produces explainable risk scores through a user-friendly interface to support faster triage.",
        tags: ["Python", "Machine Learning", "DNS/WHOIS", "Threat Detection", "Risk Scoring"],
        links: {
          github: "#", // TODO: Client to update
          demo: "#", // TODO: Client to update
        },
      },
      {
        id: "02",
        title: "Network and Vulnerability Assessment Labs",
        description: "Network scanning, traffic analysis, web request interception, and exploitation in lab environments. Findings and remediation approaches were documented, including through CTF-style exercises.",
        tags: ["Nmap", "Wireshark", "Burp Suite", "Metasploit", "CTF"],
        links: {
          writeup: "#", // TODO: Client to update
        },
      },
    ],
  },
  skills: {
    title: "SKILLS",
    groups: [
      {
        name: "Security Operations (SOC)",
        items: ["SIEM (Splunk, Wazuh, Microsoft Sentinel)", "Log Analysis", "Alert Triage", "Incident Analysis"],
      },
      {
        name: "Offensive Security (VAPT)",
        items: ["Nmap", "Burp Suite", "Metasploit", "Wireshark", "Vulnerability Assessment", "Web Application Testing", "Network Enumeration", "Traffic Analysis", "Phishing Analysis"],
      },
      {
        name: "Governance, Risk and Compliance (GRC)",
        items: ["Risk Assessment", "Security Controls", "Security Documentation and Reporting", "Cybersecurity Fundamentals"],
      },
    ],
  },
  education: {
    title: "EDUCATION",
    items: [
      {
        school: "Sister Nivedita University, Kolkata",
        degree: "B.Tech in Cybersecurity",
        date: "September 2022 – May 2026",
        gpa: "CGPA 7.04",
        focus: "Network Security, Web Application Security, Vulnerability Assessment, Security Operations",
      },
    ],
  },
  certifications: {
    title: "CERTIFICATIONS",
    items: [
      {
        title: "ISO/IEC 27001:2022 Information Security Associate (SkillFront)",
        issuer: "SkillFront",
        date: "June 2022",
        file: null, // No matching file - will remain plain text
      },
      {
        title: "Palo Alto Networks Cybersecurity Foundation",
        issuer: "Palo Alto Networks",
        date: "June 4, 2025",
        file: certMCROX0VZ80UD,
      },
      {
        title: "Network Defense Essentials (NDE)",
        issuer: "EC-Council",
        date: "June 10, 2025",
        file: certQCL4TA4CF3UD,
      },
      {
        title: "Foundations of Cybersecurity",
        issuer: "SkillFront",
        date: "June 2022",
        file: null, // No matching file - will remain plain text
      },
      {
        title: "Introduction to Cybersecurity Tools and Cyberattacks",
        issuer: "IBM",
        date: "May 21, 2025",
        file: certUQRFT1CUBLZT,
      },
      {
        title: "Assets, Threats, and Vulnerabilities",
        issuer: "Google",
        date: "June 27, 2025",
        file: certZ73DSE1VQ5LU,
      },
      {
        title: "Provisional Degree Certificate",
        issuer: "Sister Nivedita University",
        date: "June 21, 2026",
        file: downloadPdf,
      },
    ],
  },
  contact: {
    title: "LET'S WORK TOGETHER",
    tagline: "Open to security roles, SOC monitoring, VAPT engagements, and GRC work.",
    email: "sujalbakuli14@gmail.com",
    phone: "+91 9123348126",
    linkedin: "linkedin.com/in/sujal-bakuli",
    location: "Kolkata, West Bengal",
  },
  footer: {
    copyright: "© 2026 Sujal Bakuli — Cybersecurity, Kolkata",
  },
};