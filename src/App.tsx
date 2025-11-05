import { useEffect } from "react";
import { 
  GraduationCap, 
  Award, 
  Users,
  Star,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Youtube
} from "lucide-react";
import { Navigation } from "./components/Navigation";
import { CourseCard } from "./components/CourseCard";
import { HighlightCard } from "./components/HighlightCard";
import { StudentCard } from "./components/StudentCard";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function App() {
  useEffect(() => {
    document.title = "MindSeekers | Online Learning & Career Development Platform";
  }, []);

  const courses = [
    {
      title: "Full Stack Web Development Bootcamp",
      description: "Master modern web development with React, Node.js, MongoDB, and cloud deployment strategies.",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NjIzMDU2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "15 Weeks",
      level: "All Levels",
      originalPrice: "₹12,000",
      discountedPrice: "₹9,000",
    },
    {
      title: "AI & Machine Learning Mastery",
      description: "Deep dive into AI algorithms, neural networks, and practical machine learning applications.",
      image: "https://images.unsplash.com/photo-1745674684468-b9fc392fda3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwQUl8ZW58MXx8fHwxNzYyMjc2NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "20 Weeks",
      level: "Intermediate",
      originalPrice: "₹18,000",
      discountedPrice: "₹14,000",
    },
    {
      title: "Python for Data Science",
      description: "Become a data scientist with Python, Pandas, NumPy, and advanced data visualization techniques.",
      image: "https://images.unsplash.com/photo-1667372531881-6f975b1c86db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzYyMjUyNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "14 Weeks",
      level: "All Levels",
      originalPrice: "₹11,000",
      discountedPrice: "₹8,500",
    },
    {
      title: "Digital Marketing for Growth",
      description: "Learn SEO, social media marketing, Google Ads, and analytics to scale businesses online.",
      image: "https://images.unsplash.com/photo-1707301280408-8a9158f7613d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzYyMjc5OTEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "10 Weeks",
      level: "Beginner",
      originalPrice: "₹8,000",
      discountedPrice: "₹6,000",
    },
  ];

  const highlights = [
    { icon: GraduationCap, title: "Professional Training" },
    { icon: Star, title: "Top Instructors" },
    { icon: Award, title: "Online Certifications" },
    { icon: Users, title: "60,000+ Members" },
  ];

  const students = [
    {
      name: "Bhavya Vats",
      branch: "CSE",
      degree: "B.Tech",
      batch: "Sigma Student",
      company: "Salesforce",
      stipend: "₹50K+/month",
      image: "https://images.unsplash.com/photo-1563132337-f159f484226c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MjI4OTg5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Aryan",
      branch: "CSE",
      degree: "B.Tech",
      batch: "Sigma Student",
      company: "Lentra",
      stipend: "₹30K+/month",
      image: "https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbnxlbnwxfHx8fDE3NjIzMDM1Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Priya Sharma",
      branch: "IT",
      degree: "B.Tech",
      batch: "Sigma Student",
      company: "Google",
      stipend: "₹75K+/month",
      image: "https://images.unsplash.com/photo-1600178572204-6ac8886aae63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHN0dWRlbnR8ZW58MXx8fHwxNzYyMjYzOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Rahul Mehta",
      branch: "ECE",
      degree: "B.Tech",
      batch: "Sigma Student",
      company: "Microsoft",
      stipend: "₹60K+/month",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NjIzMjczODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const partners = [
    "Microsoft",
    "Google",
    "Airtel",
    "Deloitte",
    "Dell",
    "IBM",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-gray-900 mb-6 leading-tight">
                Accelerate Your Career with Expert-Led Programs
              </h1>

              <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-xl">
                Join 60,000+ learners mastering skills that drive real-world success.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2">
                  Explore Courses
                  <ArrowRight size={20} />
                </button>

                <button className="px-8 py-4 bg-white border-2 border-gray-300 rounded-lg text-gray-900 hover:border-purple-400 hover:shadow-lg transition-all duration-300">
                  Join Now
                </button>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya2luZyUyMGhhcHB5JTIwb2ZmaWNlfGVufDF8fHx8MTc2MjMyNzYxNXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Happy learners"
                  className="w-full h-auto"
                />
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -left-4 top-20 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-gray-200 hidden sm:block">
                <div className="text-3xl text-blue-600">60K+</div>
                <div className="text-sm text-gray-600">Students</div>
              </div>

              <div className="absolute -right-4 bottom-20 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-gray-200 hidden sm:block">
                <div className="text-3xl text-purple-600">95%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-6 lg:px-12 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <HighlightCard key={index} {...highlight} />
            ))}
          </div>
        </div>
      </section>

      {/* Partner Companies Section */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-gray-900 text-center mb-16">
            Trusted by Leading Companies
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg hover:shadow-lg transition-all duration-300 border border-gray-200 text-center"
              >
                <p className="text-gray-600 hover:text-gray-900 transition-colors">
                  {partner}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Selected Students Section */}
      <section id="students" className="py-24 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4 inline-block relative">
              Our Selected Students
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {students.map((student, index) => (
              <StudentCard key={index} {...student} />
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">
              Explore Our Popular Courses
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose from industry-leading courses designed to accelerate your career growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>

          <div className="text-center">
            <button className="px-8 py-4 bg-white border-2 border-gray-300 rounded-lg text-gray-900 hover:border-purple-400 hover:shadow-lg transition-all duration-300 inline-flex items-center gap-2">
              View All Courses
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 px-6 lg:px-12 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-6">
            Ready to Upskill & Get Hired?
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers with MindSeekers
          </p>

          <button className="px-10 py-4 bg-white rounded-xl text-gray-900 hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2">
            Join MindSeekers Today
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Contact Section / Footer */}
      <footer id="contact" className="py-16 px-6 lg:px-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Left - Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm">MS</span>
                </div>
                <span className="text-gray-900 tracking-tight">
                  MindSeekers
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed max-w-md">
                Empowering learners worldwide with expert-led programs, industry certifications, and career support to drive real-world success.
              </p>
            </div>

            {/* Right - Contact */}
            <div>
              <h3 className="text-gray-900 mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                    <Mail size={18} className="text-blue-600" />
                  </div>
                  <span>contact@mindseekers.live</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                    <Phone size={18} className="text-blue-600" />
                  </div>
                  <span>+91-9876543210</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                    <MapPin size={18} className="text-blue-600" />
                  </div>
                  <span>Bengaluru, India</span>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 mt-8">
                {[
                  { icon: Linkedin, href: "#" },
                  { icon: Instagram, href: "#" },
                  { icon: Youtube, href: "#" },
                ].map(({ icon: Icon, href }, index) => (
                  <a
                    key={index}
                    href={href}
                    className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 group"
                  >
                    <Icon className="text-gray-600 group-hover:text-white transition-colors" size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 MindSeekers. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
