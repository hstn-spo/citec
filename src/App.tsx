import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { CourseCard } from "./components/CourseCard";
import { PolicyCard } from "./components/PolicyCard";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/ui/accordion";
import { 
  Menu, 
  X, 
  GraduationCap, 
  BookOpen, 
  GitBranch, 
  FileCheck, 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Download,
  CheckCircle,
  TrendingUp,
  RotateCcw,
  Award,
  AlertCircle,
  Palette,
  Monitor,
  ChevronDown
} from "lucide-react";

type Program = "MMA" | "IT";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<Program>("MMA");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "capstone", "courses", "prerequisites", "policies", "contact"];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  // MMA Course data organized by year
  const mmaCoursesByYear = {
    "1st Year": {
      "First Semester": [
        { code: "RZL", title: "The Life and Works of Rizal", units: 3, description: "Study of Rizal's life, works, and writings and their impact on Philippine nationalism.", category: "theory" },
        { code: "ART", title: "Art Appreciation", units: 3, description: "Introduction to various art forms, styles, and their cultural significance.", category: "theory" },
        { code: "UTS", title: "Understanding the Self", units: 3, description: "Exploration of personal identity, self-awareness, and personal development.", category: "theory" },
        { code: "ENG", title: "English", units: 3, description: "Development of communication skills in English for academic and professional contexts.", category: "theory" },
        { code: "STS", title: "Science, Technology and Society", units: 3, description: "Examination of the relationship between science, technology, and society.", category: "theory" },
        { code: "GASPE", title: "Gender and Society in Peace Education", units: 3, description: "Understanding gender roles and promoting peace through education.", category: "theory" },
        { code: "PE1", title: "Physical Activity Towards Health and Fitness 1 (Movement Enhancement)", units: 2, description: "Basic physical fitness and movement skills development.", category: "theory" },
        { code: "MMA111", title: "Introduction to Multimedia Arts", units: 3, description: "Foundational concepts in multimedia design and digital arts.", category: "programming" },
      ],
      "Second Semester": [
        { code: "PC", title: "Purposive Communication", units: 3, description: "Advanced communication strategies for various purposes and audiences.", category: "theory" },
        { code: "MMW", title: "Mathematics in the Modern World", units: 3, description: "Application of mathematical concepts in contemporary contexts.", category: "theory" },
        { code: "RPH", title: "Readings in Philippine History", units: 3, description: "Critical analysis of Philippine historical events and narratives.", category: "theory" },
        { code: "US", title: "Understanding the Self", units: 3, description: "Continued exploration of personal identity and self-development.", category: "theory" },
        { code: "RECV", title: "Christian Values", units: 3, description: "Study of Christian ethics and values in modern society.", category: "theory" },
        { code: "PE2", title: "Physical Activity Towards Health and Fitness 2 (Fitness Exercises)", units: 2, description: "Advanced fitness training and exercise programming.", category: "theory" },
        { code: "MMA112", title: "Drawing 1", units: 3, description: "Fundamental drawing techniques and visual representation.", category: "programming" },
        { code: "MMA113", title: "History of Graphic Design", units: 3, description: "Evolution of graphic design from historical to contemporary periods.", category: "theory" },
      ],
    },
    "2nd Year": {
      "First Semester": [
        { code: "PHILPOP", title: "Philippine Pop Culture", units: 3, description: "Analysis of contemporary Philippine popular culture and media.", category: "theory" },
        { code: "FILBAS", title: "Batayan ng Sinag na Pagsilad", units: 3, description: "Foundation of Filipino language and communication.", category: "theory" },
        { code: "NSTP1", title: "National Service Training Program 1", units: 3, description: "Civic welfare and community service training.", category: "theory" },
        { code: "PE3", title: "Physical Activity Towards Health and Fitness 3", units: 2, description: "Specialized fitness and wellness activities.", category: "theory" },
        { code: "MMA211", title: "Elements of Graphic Design", units: 3, description: "Core principles of visual design and composition.", category: "programming" },
        { code: "MMA212", title: "Drawing 2", units: 3, description: "Advanced drawing techniques and artistic expression.", category: "programming" },
        { code: "MMA213", title: "Color Theory", units: 3, description: "Understanding color relationships and their application in design.", category: "programming" },
      ],
      "Second Semester": [
        { code: "TCW", title: "The Contemporary World", units: 3, description: "Analysis of global contemporary issues and interconnections.", category: "theory" },
        { code: "CONTEM", title: "Contemporary", units: 3, description: "Study of contemporary arts and cultural expressions.", category: "theory" },
        { code: "TEM", title: "English Proficiency for the Empowered Professionals", units: 3, description: "Advanced English skills for professional communication.", category: "theory" },
        { code: "NSTP2", title: "National Service Training Program 2", units: 3, description: "Advanced civic engagement and community development.", category: "theory" },
        { code: "PE4", title: "Physical Activity Towards Health and Fitness 4", units: 2, description: "Comprehensive fitness and lifestyle management.", category: "theory" },
        { code: "MMA214", title: "Writing for New Media", units: 3, description: "Content creation and writing for digital platforms.", category: "web" },
        { code: "MMAFreeElec-I", title: "Scriptwriting", units: 3, description: "Fundamentals of script development for various media.", category: "theory" },
      ],
    },
    "3rd Year": {
      "First Semester": [
        { code: "MMA311", title: "Digital Photography", units: 3, description: "Techniques and aesthetics of digital image creation.", category: "programming" },
        { code: "MMA312", title: "Motion Graphics", units: 3, description: "Animation and visual effects for multimedia projects.", category: "programming" },
        { code: "MMA314", title: "Typography and Layout", units: 3, description: "Advanced typographic design and page composition.", category: "programming" },
        { code: "MMA315", title: "Business Ventures in Multimedia", units: 3, description: "Entrepreneurship and business management in creative industries.", category: "theory" },
        { code: "MMRates", title: "Methods of Research", units: 3, description: "Research methodologies for multimedia and arts studies.", category: "theory" },
      ],
      "Second Semester": [
        { code: "MMA315", title: "3D Animation", units: 3, description: "Three-dimensional modeling and animation techniques.", category: "programming" },
        { code: "MMA316", title: "Interactive Media Design", units: 3, description: "User experience and interface design for interactive applications.", category: "web" },
        { code: "MMA317", title: "Digital Sound Production", units: 3, description: "Audio recording, editing, and production for multimedia.", category: "programming" },
        { code: "MMA318", title: "Portfolio Preparation and Exhibit", units: 3, description: "Professional portfolio development and presentation.", category: "theory" },
        { code: "MMAElec-I", title: "Digital Storyboarding", units: 3, description: "Visual planning and narrative development for media projects.", category: "programming" },
      ],
      "Summer": [
        { code: "MMAElec-II", title: "Web Programming", units: 3, description: "Front-end and back-end web development fundamentals.", category: "web" },
        { code: "MMAFreeElec-II", title: "New Media Culture", units: 3, description: "Cultural impact and theory of digital and social media.", category: "theory" },
        { code: "THESIS1", title: "Thesis/Capstone Project 1", units: 3, description: "Initial research and development of capstone project.", category: "theory" },
      ],
    },
    "4th Year": {
      "First Semester": [
        { code: "MMA411", title: "Fundamentals in Film and Video Production", units: 3, description: "Cinematography, directing, and video production techniques.", category: "programming" },
        { code: "MMA412", title: "Game Design", units: 3, description: "Principles of game mechanics and interactive entertainment design.", category: "programming" },
        { code: "MMAElec-III", title: "Brand Communications and Design", units: 3, description: "Strategic branding and visual identity development.", category: "programming" },
        { code: "MMAFreeElec-III", title: "Illustration and Publication", units: 3, description: "Editorial illustration and publication design.", category: "programming" },
        { code: "THESIS2", title: "Thesis/Capstone Project 2", units: 3, description: "Completion and defense of capstone project.", category: "theory" },
      ],
      "Second Semester": [
        { code: "PRACT", title: "Internship (250 hrs)", units: 3, description: "Professional internship in multimedia arts industry.", category: "theory" },
      ],
    },
  };

  // IT Course data
  const itCoursesByYear = {
    "1st Year": {
      "First Semester": [
        { code: "CC102T", title: "Introduction to Computing", units: 3, description: "Fundamentals of computing, hardware, software, and digital systems.", category: "systems" },
        { code: "CC100T", title: "Computer Programming", units: 3, description: "Introduction to programming concepts and problem-solving fundamentals.", category: "programming" },
        { code: "RZL", title: "The Life and Works of Rizal", units: 3, description: "Study of Rizal's life, works, and writings and their impact on Philippine nationalism.", category: "theory" },
        { code: "GE 103", title: "Art Appreciation", units: 3, description: "Introduction to various art forms, styles, and their cultural significance.", category: "theory" },
        { code: "ETH", title: "Ethics", units: 3, description: "Ethical principles and their application in technology and society.", category: "theory" },
        { code: "STS", title: "Science, Technology and Society (with basic ethics)", units: 3, description: "Examination of the relationship between science, technology, and society.", category: "theory" },
        { code: "GASPE", title: "Gender and Society w/ Peace Education", units: 3, description: "Understanding gender roles and promoting peace through education.", category: "theory" },
        { code: "PE 1", title: "Physical Activity Towards Health and Fitness 1", units: 2, description: "Basic physical fitness and movement skills development.", category: "theory" },
      ],
      "Second Semester": [
        { code: "CC101T", title: "Computer Programming 2", units: 3, description: "Advanced programming concepts and data structures.", category: "programming" },
        { code: "DM", title: "Discrete Mathematics", units: 3, description: "Logic, sets, relations, and graph theory for computer science.", category: "theory" },
        { code: "PC", title: "Purposive Communication", units: 3, description: "Advanced communication strategies for various purposes and audiences.", category: "theory" },
        { code: "CMW", title: "Contemporary World", units: 3, description: "Analysis of global contemporary issues and interconnections.", category: "theory" },
        { code: "US", title: "Understanding the Self", units: 3, description: "Exploration of personal identity, self-awareness, and personal development.", category: "theory" },
        { code: "RPH", title: "Readings in Philippine History", units: 3, description: "Critical analysis of Philippine historical events and narratives.", category: "theory" },
        { code: "UDV", title: "UB Core Values", units: 3, description: "Study of core values and ethics in university and professional life.", category: "theory" },
        { code: "PE 2", title: "Physical Activity Towards Health and Fitness 2", units: 2, description: "Advanced fitness training and exercise programming.", category: "theory" },
      ],
    },
    "2nd Year": {
      "First Semester": [
        { code: "DSA", title: "Data Structures and Algorithms", units: 3, description: "Advanced data organization and algorithm design and analysis.", category: "programming" },
        { code: "PF101", title: "Object-Oriented Programming", units: 3, description: "OOP principles, design patterns, and software engineering best practices.", category: "programming" },
        { code: "PT301", title: "Platform Technologies", units: 3, description: "Study of various computing platforms and technology stacks.", category: "systems" },
        { code: "NT101", title: "Computer Networking 1", units: 3, description: "Network protocols, architecture, and communication systems fundamentals.", category: "systems" },
        { code: "NSTP1", title: "National Service Training Program 1", units: 3, description: "Civic welfare and community service training.", category: "theory" },
        { code: "PE 3", title: "Physical Activity Towards Health and Fitness 3", units: 2, description: "Specialized fitness and wellness activities.", category: "theory" },
        { code: "PHILPOP", title: "Philippine Pop Culture", units: 3, description: "Analysis of contemporary Philippine popular culture and media.", category: "theory" },
      ],
      "Second Semester": [
        { code: "CC103T", title: "Information Management", units: 3, description: "Information systems, data management, and organizational technology.", category: "database" },
        { code: "NET102", title: "Networking 2", units: 3, description: "Advanced networking concepts, routing, and network administration.", category: "systems" },
        { code: "MS102", title: "Modeling and Simulation", units: 3, description: "Mathematical modeling and computer simulation techniques.", category: "programming" },
        { code: "TCW", title: "The Contemporary World", units: 3, description: "Global issues, cultures, and contemporary world affairs.", category: "theory" },
        { code: "TEM", title: "The Entrepreneurial Mind", units: 3, description: "Entrepreneurship principles and business innovation.", category: "theory" },
        { code: "NSTP2", title: "National Service Training Program 2", units: 3, description: "Advanced civic engagement and community development.", category: "theory" },
        { code: "PE 4", title: "Physical Activity Towards Health and Fitness 4", units: 2, description: "Comprehensive fitness and lifestyle management.", category: "theory" },
        { code: "FPR", title: "English Proficiency for the Empowered", units: 3, description: "Advanced English skills for professional communication.", category: "theory" },
      ],
    },
    "3rd Year": {
      "First Semester": [
        { code: "HC101", title: "Introduction to Human Computer Interaction", units: 3, description: "UI/UX design principles, usability testing, and user-centered design.", category: "web" },
        { code: "CC106T", title: "Applications Development and Emerging Technologies", units: 3, description: "Modern application development with cutting-edge technologies.", category: "programming" },
        { code: "ITSEC II", title: "Technology", units: 3, description: "Advanced technology concepts and emerging tech trends.", category: "systems" },
        { code: "IAS102", title: "Information Assurance and Security 1 (Fundamentals of IAS)", units: 3, description: "Cybersecurity fundamentals, risk management, and security principles.", category: "security" },
        { code: "SIA101", title: "System Integration and Architecture 1 (Fundamentals of SIA)", units: 3, description: "System design, integration patterns, and enterprise architecture.", category: "systems" },
        { code: "ITELEC I", title: "Elective 1", units: 3, description: "Specialized IT elective course based on student interest.", category: "programming" },
      ],
      "Second Semester": [
        { code: "IAS102", title: "Information Assurance and Security 2 (Advanced Topics of IAS)", units: 3, description: "Advanced cybersecurity, cryptography, and security implementation.", category: "security" },
        { code: "SA101", title: "System Administration and Maintenance", units: 3, description: "Server administration, system maintenance, and IT operations.", category: "systems" },
        { code: "IM101", title: "Fundamentals of Database System", units: 3, description: "Database design, SQL, normalization, and data management.", category: "database" },
        { code: "IPT101", title: "Integrative Programming and Technologies 1", units: 3, description: "Integration of multiple technologies and programming paradigms.", category: "programming" },
        { code: "FREE ELEC I", title: "Free Elective 1", units: 3, description: "Open elective course for general education or specialization.", category: "theory" },
      ],
      "Summer": [
        { code: "WS101", title: "Web System and Technologies", units: 3, description: "Modern web development, frameworks, and web application architecture.", category: "web" },
        { code: "CAP101", title: "Capstone Project and Research 1", units: 3, description: "Initial research and development of capstone project.", category: "theory" },
        { code: "ITELEC II", title: "Elective 2", units: 3, description: "Advanced specialized IT elective course.", category: "programming" },
      ],
    },
    "4th Year": {
      "First Semester": [
        { code: "IPT102", title: "Integrative Programming and Technologies 2", units: 3, description: "Advanced integration techniques and full-stack development.", category: "programming" },
        { code: "CAP102", title: "Capstone Project and Research 2", units: 3, description: "Completion and defense of capstone project.", category: "theory" },
        { code: "ITELEC III", title: "Elective 3", units: 3, description: "Specialized advanced IT elective course.", category: "programming" },
        { code: "FREE ELEC II", title: "Free Elective 2", units: 3, description: "Open elective course for additional specialization.", category: "theory" },
        { code: "FREE ELEC III", title: "Free Elective 3", units: 3, description: "Open elective course for comprehensive skill development.", category: "theory" },
      ],
      "Second Semester": [
        { code: "PRAC101", title: "Practicum (486 hrs Internship)", units: 6, description: "Professional internship and on-the-job training in IT industry.", category: "theory" },
      ],
    },
  };

  const coursesByYear = selectedProgram === "MMA" ? mmaCoursesByYear : itCoursesByYear;
  const programInfo = {
    MMA: {
      name: "Multi-Media Arts",
      icon: Palette,
      color: "#FFD400",
      description: "Creative design, digital arts, and multimedia production",
    },
    IT: {
      name: "Information Technology",
      icon: Monitor,
      color: "#00D4FF",
      description: "Software development, systems administration, and IT solutions",
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b-4 border-[#FFD400] z-50 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-[#2B2B2B]" />
              </div>
              <div>
                <div className="text-[#2B2B2B] tracking-tight" style={{ fontSize: '1.25rem', fontWeight: 700 }}>CITEC</div>
                <div className="text-xs text-[#2B2B2B]/60">Curriculum Portal</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {[
                { id: "capstone", label: "Capstone" },
                { id: "courses", label: "Courses" },
                { id: "prerequisites", label: "Prerequisites" },
                { id: "policies", label: "Policies" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? "bg-[#FFD400] text-[#2B2B2B]"
                      : "text-[#2B2B2B] hover:bg-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-[#2B2B2B]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {[
                { id: "capstone", label: "Capstone" },
                { id: "courses", label: "Courses" },
                { id: "prerequisites", label: "Prerequisites" },
                { id: "policies", label: "Policies" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? "bg-[#FFD400] text-[#2B2B2B]"
                      : "text-[#2B2B2B] hover:bg-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="pt-32 pb-20 px-4 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)' }}
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFD400] opacity-10 transform skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-[#FFD400] rounded-full mb-6">
              <span className="text-[#2B2B2B]">College of Information Technology & Engineering</span>
            </div>
            <h1 className="text-[#2B2B2B] mb-6">CITEC Curriculum Overview</h1>
            <h3 className="text-[#2B2B2B]/70 mb-8">Empowering Future Innovators in Technology and Engineering.</h3>
            <p className="text-lg text-[#2B2B2B]/80 mb-10 max-w-2xl">
              The CITEC curriculum is designed to prepare students for successful careers in the rapidly evolving fields of 
              information technology and engineering. Our comprehensive program combines theoretical foundations with 
              practical applications, ensuring graduates are industry-ready and equipped with cutting-edge skills.
            </p>
            <Button 
              onClick={() => scrollToSection("courses")}
              className="bg-[#FFD400] text-[#2B2B2B] hover:bg-[#FFD400]/90 px-8 py-6 h-auto"
            >
              View Curriculum
            </Button>
          </div>
        </div>
      </section>

      {/* Capstone Section */}
      <section id="capstone" className="py-20 px-4 lg:px-8 bg-[#F5F5F5]">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-[#2B2B2B]" />
            </div>
            <h2 className="text-[#2B2B2B]">Capstone Project Requirements</h2>
          </div>
          <p className="text-lg text-[#2B2B2B]/70 mb-12 max-w-3xl">
            The Capstone Project is the culmination of your academic journey, where you'll apply everything you've learned 
            to solve real-world problems and demonstrate your expertise in your chosen field.
          </p>

          {/* Highlight Box */}
          <div className="bg-[#FFD400] border-4 border-[#2B2B2B] rounded-xl p-8 mb-12 max-w-3xl">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-[#2B2B2B] flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-[#2B2B2B] mb-2">Minimum Grade Requirement</h4>
                <p className="text-[#2B2B2B]/80">
                  Students must maintain a grade of <strong>2.5 or above</strong> in prerequisite courses to qualify 
                  for the Capstone Project. This ensures you have the necessary foundation to succeed.
                </p>
              </div>
            </div>
          </div>

          {/* Requirements Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border-2 border-[#E0E0E0] rounded-xl p-6">
              <div className="w-12 h-12 bg-[#2B2B2B] rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-[#FFD400]" />
              </div>
              <h4 className="text-[#2B2B2B] mb-3">Proposal Submission</h4>
              <ul className="space-y-2 text-[#2B2B2B]/70">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Project proposal with clear objectives</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Literature review and methodology</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Timeline and resource planning</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-[#E0E0E0] rounded-xl p-6">
              <div className="w-12 h-12 bg-[#2B2B2B] rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-[#FFD400]" />
              </div>
              <h4 className="text-[#2B2B2B] mb-3">Progress Reports</h4>
              <ul className="space-y-2 text-[#2B2B2B]/70">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Monthly progress updates</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Mid-semester presentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Advisor consultations</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-[#E0E0E0] rounded-xl p-6">
              <div className="w-12 h-12 bg-[#2B2B2B] rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-[#FFD400]" />
              </div>
              <h4 className="text-[#2B2B2B] mb-3">Final Defense & Documentation</h4>
              <ul className="space-y-2 text-[#2B2B2B]/70">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Complete project documentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Oral defense presentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <span>Working prototype or implementation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#2B2B2B]" />
              </div>
              <div>
                <h2 className="text-[#2B2B2B]">Course Subjects</h2>
                <div className="h-1 w-32 bg-[#FFD400] mt-2"></div>
              </div>
            </div>
            
            {/* Program Selection Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2B2B2B] text-white hover:bg-[#2B2B2B]/90">
                  <span className="mr-2">Viewing:</span>
                  <span className="px-3 py-1 bg-[#FFD400] text-[#2B2B2B] rounded-full">
                    {selectedProgram === "MMA" ? "Multi-Media Arts" : "Information Technology"}
                  </span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle className="text-[#2B2B2B]">Select Program Curriculum</DialogTitle>
                  <DialogDescription>
                    Choose which curriculum you'd like to view. You can switch between programs at any time.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  {(["MMA", "IT"] as Program[]).map((program) => {
                    const ProgramIcon = programInfo[program].icon;
                    return (
                      <button
                        key={program}
                        onClick={() => {
                          setSelectedProgram(program);
                          setIsDialogOpen(false);
                        }}
                        className={`p-6 rounded-xl border-2 text-left transition-all hover:shadow-lg ${
                          selectedProgram === program
                            ? "border-[#FFD400] bg-[#FFD400]/10"
                            : "border-[#E0E0E0] hover:border-[#FFD400]"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 bg-[#FFD400] rounded-lg flex items-center justify-center flex-shrink-0">
                            <ProgramIcon className="w-7 h-7 text-[#2B2B2B]" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[#2B2B2B] mb-1">{programInfo[program].name}</h4>
                            <p className="text-sm text-[#2B2B2B]/70">{programInfo[program].description}</p>
                            {selectedProgram === program && (
                              <div className="mt-3 inline-flex items-center gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-[#FFD400]" />
                                <span className="text-[#2B2B2B]">Currently viewing</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          <p className="text-lg text-[#2B2B2B]/70 mb-12 max-w-3xl">
            {selectedProgram === "MMA" 
              ? "The Multi-Media Arts curriculum combines creative design, digital arts, and multimedia production across four years of comprehensive study."
              : "The Information Technology curriculum focuses on software development, systems administration, networking, and emerging technologies to prepare students for diverse IT careers."
            }
          </p>

          {Object.entries(coursesByYear).map(([year, semesters], idx) => {
            // Count total courses and units for the year
            const semesterEntries = Object.entries(semesters);
            const totalCourses = semesterEntries.reduce((acc, [_, courses]) => acc + courses.length, 0);
            const totalUnits = semesterEntries.reduce((acc, [_, courses]) => 
              acc + courses.reduce((sum, course) => sum + course.units, 0), 0
            );

            return (
              <div key={year} className="mb-6 last:mb-0">
                <div 
                  className="rounded-xl border-2 border-[#E0E0E0] overflow-hidden hover:border-[#FFD400] transition-all"
                  style={{ 
                    background: idx % 2 === 0 ? '#FFFFFF' : '#F5F5F5'
                  }}
                >
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value={year} className="border-none">
                      <AccordionTrigger className="px-6 py-4 hover:no-underline">
                        <div className="flex items-center justify-between w-full pr-4">
                          <div className="flex items-center gap-4">
                            <div 
                              className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ 
                                background: idx % 2 === 0 ? '#2B2B2B' : '#FFD400',
                                color: idx % 2 === 0 ? '#FFD400' : '#2B2B2B'
                              }}
                            >
                              <GraduationCap className="w-7 h-7" />
                            </div>
                            <div className="text-left">
                              <h3 className="text-[#2B2B2B]">{year}</h3>
                              <p className="text-sm text-[#2B2B2B]/60 mt-1">
                                {totalCourses} {totalCourses === 1 ? 'Course' : 'Courses'} • {totalUnits} Units
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-[#2B2B2B]/70 hidden sm:block">Click to view courses</span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="space-y-6 mt-2">
                          {semesterEntries.map(([semester, courses]) => (
                            <div key={semester}>
                              <div className="flex items-center gap-3 mb-4">
                                <div className="h-px flex-1 bg-[#FFD400]"></div>
                                <h4 className="text-[#2B2B2B] px-3 py-1 bg-[#FFD400] rounded-full">
                                  {semester}
                                </h4>
                                <div className="h-px flex-1 bg-[#FFD400]"></div>
                              </div>
                              <div className="grid md:grid-cols-2 gap-4">
                                {courses.map((course) => (
                                  <CourseCard key={course.code} {...course} />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Prerequisites Section */}
      <section 
        id="prerequisites" 
        className="py-20 px-4 lg:px-8"
        style={{ background: 'linear-gradient(180deg, #E0E0E0 0%, #F5F5F5 100%)' }}
      >
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center">
              <GitBranch className="w-6 h-6 text-[#2B2B2B]" />
            </div>
            <h2 className="text-[#2B2B2B]">Prerequisites & Course Flow</h2>
          </div>
          <p className="text-lg text-[#2B2B2B]/70 mb-12 max-w-3xl">
            Understanding the prerequisite relationships helps you plan your academic journey and ensures you're 
            properly prepared for advanced coursework.
          </p>

          {/* Course Flow Visualization */}
          <div className="bg-white rounded-xl p-8 border-2 border-[#E0E0E0] mb-8">
            <h4 className="text-[#2B2B2B] mb-8">Core Programming Track</h4>
            <div className="space-y-8">
              {[
                { from: "CS101: Intro to Programming", to: "CS201: Data Structures", color: "#FFD400" },
                { from: "CS201: Data Structures", to: "CS301: Algorithms", color: "#FFD400" },
                { from: "CS202: OOP", to: "CS303: Software Engineering", color: "#FFD400" },
                { from: "CS301: Algorithms", to: "CS401: Machine Learning", color: "#FFD400" },
              ].map((flow, idx) => (
                <div key={idx} className="flex items-center gap-4 flex-wrap">
                  <div className="bg-[#F5F5F5] border-2 border-[#E0E0E0] rounded-lg px-6 py-4 flex-1 min-w-[200px]">
                    <span className="text-[#2B2B2B]">{flow.from}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-0.5 w-12 bg-[#FFD400]"></div>
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-12 border-l-[#FFD400]"></div>
                  </div>
                  <div className="bg-[#F5F5F5] border-2 border-[#FFD400] rounded-lg px-6 py-4 flex-1 min-w-[200px]">
                    <span className="text-[#2B2B2B]">{flow.to}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FFD400]/10 border-2 border-[#FFD400] rounded-xl p-6">
            <h5 className="text-[#2B2B2B] mb-3">Important Notes</h5>
            <ul className="space-y-2 text-[#2B2B2B]/80">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#2B2B2B] flex-shrink-0 mt-0.5" />
                <span>Prerequisites must be completed with a passing grade before enrolling in advanced courses</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#2B2B2B] flex-shrink-0 mt-0.5" />
                <span>Some courses may have co-requisites that must be taken simultaneously</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#2B2B2B] flex-shrink-0 mt-0.5" />
                <span>Consult your academic advisor for personalized course planning</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section id="policies" className="py-20 px-4 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-[#2B2B2B]" />
            </div>
            <h2 className="text-[#2B2B2B]">Academic Policies</h2>
          </div>
          <p className="text-lg text-[#2B2B2B]/70 mb-12 max-w-3xl">
            Understanding our academic policies ensures you stay on track and maintain good academic standing 
            throughout your time at CITEC.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <PolicyCard
              icon={TrendingUp}
              title="Minimum Grade for Continuation"
              description="Students must maintain a cumulative GPA of 2.0 or higher to remain in good academic standing. Individual courses require a minimum grade of 1.0 (passing) to earn credit."
            />
            <PolicyCard
              icon={RotateCcw}
              title="Retake Policy"
              description="Students may retake a course up to two times if they receive a failing grade. The highest grade earned will be counted toward the GPA, but all attempts remain on the transcript."
            />
            <PolicyCard
              icon={AlertCircle}
              title="Probation Rules"
              description="Students with a GPA below 2.0 will be placed on academic probation and must meet with their advisor. Continued low performance may result in academic dismissal."
            />
            <PolicyCard
              icon={Award}
              title="Capstone Eligibility"
              description="To enroll in the Capstone Project, students must have completed all prerequisite courses with grades of 2.5 or higher and maintain good academic standing."
              highlight={true}
            />
          </div>

          <div className="bg-[#2B2B2B] text-white rounded-xl p-8">
            <h4 className="mb-4">Additional Important Policies</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-[#FFD400] mb-2">Attendance Requirements</h5>
                <p className="text-white/80">Students must attend at least 80% of all scheduled classes to receive credit for a course.</p>
              </div>
              <div>
                <h5 className="text-[#FFD400] mb-2">Academic Integrity</h5>
                <p className="text-white/80">All work must be original. Plagiarism and cheating will result in disciplinary action.</p>
              </div>
              <div>
                <h5 className="text-[#FFD400] mb-2">Deadline Policy</h5>
                <p className="text-white/80">Late submissions may be accepted with prior approval and may incur grade penalties.</p>
              </div>
              <div>
                <h5 className="text-[#FFD400] mb-2">Grade Appeals</h5>
                <p className="text-white/80">Students may appeal grades within two weeks of receiving their final grade.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer Section */}
      <section id="contact" className="py-20 px-4 lg:px-8 bg-[#2B2B2B] text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-white mb-6">Get in Touch</h2>
              <p className="text-white/80 mb-8">
                Have questions about the curriculum or admissions? Our team is here to help you navigate your 
                academic journey.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#2B2B2B]" />
                  </div>
                  <div>
                    <h5 className="text-[#FFD400] mb-1">Email</h5>
                    <p className="text-white/80">info@citec.edu</p>
                    <p className="text-white/80">admissions@citec.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#2B2B2B]" />
                  </div>
                  <div>
                    <h5 className="text-[#FFD400] mb-1">Phone</h5>
                    <p className="text-white/80">+1 (555) 123-4567</p>
                    <p className="text-white/80">+1 (555) 123-4568</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD400] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#2B2B2B]" />
                  </div>
                  <div>
                    <h5 className="text-[#FFD400] mb-1">Address</h5>
                    <p className="text-white/80">
                      College of Information Technology<br />
                      and Engineering Curriculum<br />
                      123 University Avenue<br />
                      Tech City, TC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white mb-6">Download Resources</h3>
              <p className="text-white/80 mb-6">
                Access the complete curriculum guide, course catalog, and academic calendar.
              </p>
              
              <Button className="bg-[#FFD400] text-[#2B2B2B] hover:bg-[#FFD400]/90 mb-8 w-full md:w-auto">
                <Download className="w-5 h-5 mr-2" />
                Download Full Curriculum (PDF)
              </Button>

              <div className="mt-12">
                <h5 className="text-[#FFD400] mb-4">Connect With Us</h5>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Linkedin, label: "LinkedIn" },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-12 h-12 bg-[#FFD400] hover:bg-white rounded-lg flex items-center justify-center transition-colors group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-6 h-6 text-[#2B2B2B]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FFD400] rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-[#2B2B2B]" />
                </div>
                <span className="text-white">CITEC Department</span>
              </div>
              <p className="text-white/60 text-sm">© 2025 CITEC Department. All rights reserved.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}