import React, { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Award, FileText, Users, Video, Sparkles, Phone,
  MapPin, Menu, X, LogOut, CheckCircle, Search, Filter, Download,
  ShieldCheck, Briefcase, Calendar, User, Settings, Bell, Send,
  ExternalLink, ChevronRight, Plus, Edit, Trash2, Eye, Lock,
  Layers, Cpu, Play, Check, AlertCircle, Laptop, Globe, TrendingUp
} from 'lucide-react';

const LOGO_PATH = '/public/assets/aistudio/WhatsApp_Image_2026-11-25_at_4.14.16_PM__1__f7c4b944.jpeg';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'courses' | 'projects' | 'vlog' | 'notifications' | 'contact' | 'student-login' | 'student-register' | 'admin-login' | 'student-dashboard' | 'admin-dashboard'>('home');
  const [user, setUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [textbooks, setTextbooks] = useState<any[]>([]);
  const [examMarks, setExamMarks] = useState<any[]>([]);
  const [vivaMarks, setVivaMarks] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [vlogs, setVlogs] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [selectedVlog, setSelectedVlog] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Fetch initial data
  useEffect(() => {
    fetchData();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const fetchData = async () => {
    try {
      const [crsRes, matRes, txtRes, notRes, prjRes, vlgRes, enqRes, stdRes, statRes] = await Promise.all([
        fetch('/api/courses').then(r => r.json()),
        fetch('/api/materials').then(r => r.json()),
        fetch('/api/textbooks').then(r => r.json()),
        fetch('/api/notifications').then(r => r.json()),
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/vlogs').then(r => r.json()),
        fetch('/api/enquiries').then(r => r.json()),
        fetch('/api/students').then(r => r.json()),
        fetch('/api/stats').then(r => r.json())
      ]);
      setCourses(crsRes);
      setMaterials(matRes);
      setTextbooks(txtRes);
      setNotifications(notRes);
      setProjects(prjRes);
      setVlogs(vlgRes);
      setEnquiries(enqRes);
      setStudents(stdRes);
      setStats(statRes);
    } catch (e) {
      console.error('Failed to load data', e);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    showToast('Logged out successfully.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0B1F4B] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-blue-500/30 animate-bounce">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Top Bar / Navigation */}
      <header className="sticky top-0 z-40 bg-[#07152F]/95 backdrop-blur-md border-b border-blue-900/40 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-12 h-12 bg-white rounded-xl p-1 shadow-md flex items-center justify-center overflow-hidden">
                <img src={LOGO_PATH} alt="Sisco Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white block leading-none">SISCO</span>
                <span className="text-[10px] tracking-widest text-blue-400 uppercase font-bold">Media School</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-200">
              <button onClick={() => setCurrentView('home')} className={`hover:text-blue-400 transition ${currentView === 'home' ? 'text-blue-400 font-bold' : ''}`}>Home</button>
              <button onClick={() => setCurrentView('about')} className={`hover:text-blue-400 transition ${currentView === 'about' ? 'text-blue-400 font-bold' : ''}`}>About</button>
              <button onClick={() => setCurrentView('courses')} className={`hover:text-blue-400 transition ${currentView === 'courses' ? 'text-blue-400 font-bold' : ''}`}>Courses</button>
              <button onClick={() => setCurrentView('projects')} className={`hover:text-blue-400 transition ${currentView === 'projects' ? 'text-blue-400 font-bold' : ''}`}>Student Projects</button>
              <button onClick={() => setCurrentView('vlog')} className={`hover:text-blue-400 transition ${currentView === 'vlog' ? 'text-blue-400 font-bold' : ''}`}>Vlog</button>
              <button onClick={() => setCurrentView('notifications')} className={`hover:text-blue-400 transition ${currentView === 'notifications' ? 'text-blue-400 font-bold' : ''}`}>Notifications</button>
              <button onClick={() => setCurrentView('contact')} className={`hover:text-blue-400 transition ${currentView === 'contact' ? 'text-blue-400 font-bold' : ''}`}>Contact</button>
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              {user ? (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setCurrentView(user.role === 'admin' ? 'admin-dashboard' : 'student-dashboard')}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg transition"
                  >
                    <User className="w-4 h-4" />
                    <span>{user.name} ({user.role === 'admin' ? 'Admin' : 'Dashboard'})</span>
                  </button>
                  <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-400 transition" title="Logout">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setCurrentView('student-login')}
                    className="text-slate-300 hover:text-white px-3 py-2 text-sm font-semibold transition"
                  >
                    Student Login
                  </button>
                  <button
                    onClick={() => setCurrentView('student-register')}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:shadow-blue-500/25 transition"
                  >
                    Join Now
                  </button>
                  <a
                    href="https://wa.me/918089412111?text=Hello%20Sisco%20Media%20School,%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md transition flex items-center space-x-1.5"
                  >
                    <Phone className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-2">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-300 hover:text-white">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#07152F] border-b border-blue-900 px-4 pt-2 pb-6 space-y-3">
            <button onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Home</button>
            <button onClick={() => { setCurrentView('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">About</button>
            <button onClick={() => { setCurrentView('courses'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Courses</button>
            <button onClick={() => { setCurrentView('projects'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Student Projects</button>
            <button onClick={() => { setCurrentView('vlog'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Vlog</button>
            <button onClick={() => { setCurrentView('notifications'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Notifications</button>
            <button onClick={() => { setCurrentView('contact'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-200 font-medium">Contact</button>
            <div className="pt-2 border-t border-blue-900/60 flex flex-col space-y-2">
              {user ? (
                <>
                  <button onClick={() => { setCurrentView(user.role === 'admin' ? 'admin-dashboard' : 'student-dashboard'); setMobileMenuOpen(false); }} className="bg-blue-600 text-white py-2 rounded-xl text-center font-bold">Dashboard</button>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-red-400 py-2 text-center font-medium">Logout</button>
                </>
              ) : (
                <>
                  <button onClick={() => { setCurrentView('student-login'); setMobileMenuOpen(false); }} className="text-slate-300 py-2 text-center font-semibold">Student Login</button>
                  <button onClick={() => { setCurrentView('student-register'); setMobileMenuOpen(false); }} className="bg-blue-600 text-white py-2.5 rounded-xl text-center font-bold">Join Now</button>
                  <a href="https://wa.me/918089412111" target="_blank" rel="noreferrer" className="bg-emerald-600 text-white py-2.5 rounded-xl text-center font-bold flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Router */}
      <main>
        {currentView === 'home' && <HomeView setCurrentView={setCurrentView} courses={courses} projects={projects} vlogs={vlogs} setSelectedVlog={setSelectedVlog} />}
        {currentView === 'about' && <AboutView setCurrentView={setCurrentView} />}
        {currentView === 'courses' && <CoursesView courses={courses} setCurrentView={setCurrentView} />}
        {currentView === 'projects' && <ProjectsView projects={projects} />}
        {currentView === 'vlog' && <VlogView vlogs={vlogs} selectedVlog={selectedVlog} setSelectedVlog={setSelectedVlog} />}
        {currentView === 'notifications' && <NotificationsView notifications={notifications} />}
        {currentView === 'contact' && <ContactView showToast={showToast} />}
        {currentView === 'student-login' && <StudentLogin setUser={setUser} setCurrentView={setCurrentView} showToast={showToast} />}
        {currentView === 'student-register' && <StudentRegister courses={courses} setUser={setUser} setCurrentView={setCurrentView} showToast={showToast} />}
        {currentView === 'admin-login' && <AdminLogin setUser={setUser} setCurrentView={setCurrentView} showToast={showToast} />}
        {currentView === 'student-dashboard' && <StudentDashboard user={user} materials={materials} textbooks={textbooks} examMarks={examMarks} vivaMarks={vivaMarks} notifications={notifications} courses={courses} showToast={showToast} />}
        {currentView === 'admin-dashboard' && <AdminDashboard user={user} students={students} courses={courses} materials={materials} textbooks={textbooks} examMarks={examMarks} vivaMarks={vivaMarks} notifications={notifications} projects={projects} vlogs={vlogs} enquiries={enquiries} stats={stats} fetchData={fetchData} showToast={showToast} />}
      </main>

      {/* Footer */}
      <footer className="bg-[#07152F] text-slate-300 pt-16 pb-12 border-t border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-xl p-1 flex items-center justify-center">
                  <img src={LOGO_PATH} alt="Sisco Logo" className="w-full h-full object-contain" />
                </div>
                <span className="text-xl font-black text-white">SISCO MEDIA SCHOOL</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Where Creativity Meets AI. Where Skills Become Careers. A premier media academy with 17 years of educational excellence in Calicut and Perinthalmanna.
              </p>
              <div className="pt-2 flex items-center space-x-4">
                <a href="https://wa.me/918089412111" target="_blank" rel="noreferrer" className="bg-emerald-600/20 text-emerald-400 p-2.5 rounded-xl hover:bg-emerald-600 hover:text-white transition">
                  <Phone className="w-5 h-5" />
                </a>
                <span className="text-sm font-semibold text-white">WhatsApp: +91 80894 12111</span>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Campuses</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Calicut Campus:</strong> Mavoor Road, Calicut, Kerala</span>
                </li>
                <li className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Perinthalmanna Campus:</strong> Near Jubilee Hospital, Perinthalmanna</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm">
                <li><button onClick={() => setCurrentView('about')} className="hover:text-blue-400 transition">About Academy</button></li>
                <li><button onClick={() => setCurrentView('courses')} className="hover:text-blue-400 transition">All Courses & Diplomas</button></li>
                <li><button onClick={() => setCurrentView('projects')} className="hover:text-blue-400 transition">Student Projects Gallery</button></li>
                <li><button onClick={() => setCurrentView('vlog')} className="hover:text-blue-400 transition">Vlog & Articles</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="hover:text-blue-400 transition">Contact & Enquiry</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Portals</h3>
              <ul className="space-y-2.5 text-sm">
                <li><button onClick={() => setCurrentView('student-login')} className="hover:text-blue-400 transition">Student Login</button></li>
                <li><button onClick={() => setCurrentView('student-register')} className="hover:text-blue-400 transition">Student Registration</button></li>
                <li><button onClick={() => setCurrentView('admin-login')} className="hover:text-blue-400 transition">Admin Portal</button></li>
                <li><button onClick={() => setCurrentView('notifications')} className="hover:text-blue-400 transition">Notifications</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-blue-900/40 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Sisco Media School (Sisco Institute). All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
              <span className="hover:text-slate-400 cursor-pointer">Accreditation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// 1. HOME VIEW
function HomeView({ setCurrentView, courses, projects, vlogs, setSelectedVlog }: any) {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#07152F] via-[#0B1F4B] to-[#1E3A8A] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-blue-300 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>17 Years of Educational Excellence in Kerala</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Build Your Future in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AI, Digital Marketing & Creative Media</span>
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                Learn AI, Graphic Design, Digital Marketing, Video Production, Video Editing, VFX, UI/UX and Freelancing through practical industry-oriented training at Calicut and Perinthalmanna.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setCurrentView('courses')}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition flex items-center space-x-2"
                >
                  <span>Explore Courses</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentView('student-register')}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold backdrop-blur-md transition"
                >
                  Join Sisco Media School
                </button>
                <a
                  href="https://wa.me/918089412111"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-xl font-bold shadow-lg transition flex items-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
              <div className="pt-6 flex items-center space-x-8 text-sm text-slate-400">
                <div>
                  <strong className="text-white text-lg block">17+</strong> Years Experience
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div>
                  <strong className="text-white text-lg block">2 Campuses</strong> Calicut & Perinthalmanna
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div>
                  <strong className="text-white text-lg block">100%</strong> Practical Training
                </div>
              </div>
            </div>

            {/* Creative Visual Showcase */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-slate-900 border border-blue-500/30 rounded-3xl p-6 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <span className="text-xs font-mono text-slate-400">sisco_studio_v2026.exe</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-video group">
                  <img
                    src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=1200"
                    alt="Sisco Students Production Lab"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Studio Training</span>
                      <h3 className="text-white font-bold text-lg">Where Creativity Meets AI</h3>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                    <Sparkles className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <span className="text-xs font-semibold text-slate-300">30+ AI Tools</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                    <Video className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                    <span className="text-xs font-semibold text-slate-300">VFX & Cinema</span>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                    <TrendingUp className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                    <span className="text-xs font-semibold text-slate-300">Digital Growth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Intro & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest">About Sisco Media School</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              A Specialized Media Academy Under Sisco Institute
            </h2>
            <p className="text-slate-600 leading-relaxed">
              With 17 years of institutional experience in professional education, Sisco Media School empowers creative minds with cutting-edge mastery in AI filmmaking, digital marketing, graphic design, UI/UX, video editing, and VFX.
            </p>
            <div className="pt-2 flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span className="font-semibold text-sm text-slate-800">Calicut Campus</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span className="font-semibold text-sm text-slate-800">Perinthalmanna Campus</span>
              </div>
            </div>
          </div>
          <div className="bg-[#EFF6FF] p-6 rounded-2xl border border-blue-100 flex flex-col justify-center text-center">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest mb-2">Our Core Philosophy</span>
            <div className="text-xl font-black text-[#0B1F4B] tracking-wide">
              Learn → Create → Practice → Work → Grow
            </div>
          </div>
        </div>
      </section>

      {/* Featured Diploma */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Flagship Program</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            8-Month Full Stack AI Digital Marketing & Multimedia Diploma
          </h2>
          <p className="text-slate-600 text-sm">
            The ultimate industry-grade diploma combining creative production with high-performance marketing.
          </p>
        </div>

        {courses.slice(0, 1).map((crs: any) => (
          <div key={crs.id} className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[300px]">
              <img src={crs.image} alt={crs.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-md">
                {crs.duration}
              </div>
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{crs.category}</span>
                  <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">{crs.campus}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">{crs.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{crs.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {crs.modules.slice(0, 6).map((m: string, i: number) => (
                    <div key={i} className="flex items-center space-x-2 text-xs font-medium text-slate-700">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Total Program Fee</span>
                  <span className="text-2xl font-black text-slate-900">{crs.price}</span>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setCurrentView('courses')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-xl font-bold text-sm transition"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => setCurrentView('student-register')}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/30 transition"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Student Projects Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10">
          <div>
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Creative Portfolio</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Student Projects Gallery</h2>
          </div>
          <button
            onClick={() => setCurrentView('projects')}
            className="mt-4 sm:mt-0 text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center space-x-1"
          >
            <span>View All Projects</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p: any) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group">
              <div className="relative aspect-video overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 bg-[#0B1F4B]/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition">{p.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">{p.description}</p>
                <div className="pt-2 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>By {p.student_name}</span>
                  <span className="text-blue-600 font-bold">Sisco Student</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Vlogs Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10">
          <div>
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Industry Insights</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Latest Vlogs & Articles</h2>
          </div>
          <button
            onClick={() => setCurrentView('vlog')}
            className="mt-4 sm:mt-0 text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center space-x-1"
          >
            <span>Explore All Articles</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vlogs.map((v: any) => (
            <div
              key={v.id}
              onClick={() => { setSelectedVlog(v); setCurrentView('vlog'); }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {v.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-4 text-xs text-slate-400 font-medium">
                    <span>{v.date}</span>
                    <span>•</span>
                    <span>{v.reading_time}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition leading-snug">{v.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">{v.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>Read Full Article</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admission CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#07152F] via-[#0B1F4B] to-[#1E3A8A] rounded-3xl p-8 sm:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">Admissions Open 2026</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Ready to Become a High-Paid Media Professional?</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Join Sisco Media School at Calicut or Perinthalmanna. Transform your creative passion into a thriving global career with 100% practical training.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setCurrentView('student-register')}
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition"
              >
                Register Online Now
              </button>
              <a
                href="https://wa.me/918089412111"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// 2. ABOUT VIEW
function AboutView({ setCurrentView }: any) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">About Sisco Media School</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Where Creativity Meets AI</h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Sisco Media School is a specialized media academy under Sisco Institute, backed by 17 years of institutional excellence in professional education and skill development across Kerala.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">Calicut Campus</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Located at Mavoor Road, Calicut — equipped with high-end production studios, color grading suites, AI workstations, and professional shooting floors.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">Perinthalmanna Campus</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Located near Jubilee Hospital, Perinthalmanna — providing world-class design labs, digital marketing agency simulation rooms, and expert mentorship.
          </p>
        </div>
      </div>

      <div className="bg-[#07152F] text-white p-10 sm:p-16 rounded-3xl shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">Our Methodology</span>
          <h2 className="text-3xl font-black tracking-tight">Learn → Create → Practice → Work → Grow</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            We believe true mastery comes from hands-on creation. Students work on live commercial client briefs, build professional portfolios, and master 30+ cutting-edge AI tools before stepping into the industry.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentView('courses')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition"
            >
              Explore Our Programs
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700">
            <Sparkles className="w-8 h-8 text-blue-400 mb-3" />
            <h4 className="font-bold text-white mb-1">AI Integration</h4>
            <p className="text-xs text-slate-400">Embedding AI in design, video, and marketing workflows.</p>
          </div>
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700">
            <Briefcase className="w-8 h-8 text-cyan-400 mb-3" />
            <h4 className="font-bold text-white mb-1">Freelance Mastery</h4>
            <p className="text-xs text-slate-400">Client acquisition, pricing, and global remote work.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. COURSES VIEW
function CoursesView({ courses, setCurrentView }: any) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Professional Curriculum</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Courses & Diplomas</h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Industry-endorsed programs designed to transform beginners into expert creators, video editors, designers, and digital marketers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {courses.map((crs: any) => (
          <div key={crs.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="relative aspect-video">
                <img src={crs.image} alt={crs.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-md">
                  {crs.duration}
                </div>
                <div className="absolute top-4 right-4 bg-[#0B1F4B] text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-md">
                  {crs.category}
                </div>
              </div>
              <div className="p-8 space-y-4">
                <span className="text-xs font-bold text-slate-500">{crs.campus}</span>
                <h3 className="text-2xl font-black text-slate-900">{crs.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{crs.description}</p>
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Key Modules:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {crs.modules.map((m: string, i: number) => (
                      <div key={i} className="flex items-center space-x-2 text-xs font-medium text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="p-8 pt-0 flex items-center justify-between border-t border-slate-100 mt-6">
              <div>
                <span className="text-xs text-slate-400 block">Fee</span>
                <span className="text-2xl font-black text-slate-900">{crs.price}</span>
              </div>
              <button
                onClick={() => setCurrentView('student-register')}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/30 transition"
              >
                Enroll in Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. STUDENT PROJECTS GALLERY
function ProjectsView({ projects }: any) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Graphic Design', 'Branding', 'VFX', 'UI/UX', 'AI Creations', 'Video Editing'];

  const filtered = filter === 'All' ? projects : projects.filter((p: any) => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Student Showcase</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Student Projects Gallery</h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Explore outstanding creative work crafted by Sisco Media School students during their diploma and certificate programs.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${filter === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p: any) => (
          <div key={p.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 group">
            <div className="relative aspect-video overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute top-4 left-4 bg-[#0B1F4B] text-white text-xs font-bold px-3.5 py-1 rounded-full">
                {p.category}
              </span>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">{p.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed">{p.description}</p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-slate-500 border-t border-slate-100">
                <span>Creator: <strong className="text-slate-800">{p.student_name}</strong></span>
                <span className="text-blue-600">Sisco Media School</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. VLOG VIEW
function VlogView({ vlogs, selectedVlog, setSelectedVlog }: any) {
  if (selectedVlog) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <button
          onClick={() => setSelectedVlog(null)}
          className="text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center space-x-1"
        >
          <span>← Back to All Articles</span>
        </button>
        <div className="space-y-4">
          <span className="bg-blue-100 text-blue-700 px-3.5 py-1 rounded-full text-xs font-bold">{selectedVlog.category}</span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">{selectedVlog.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-slate-500">
            <span>By {selectedVlog.author}</span>
            <span>•</span>
            <span>{selectedVlog.date}</span>
            <span>•</span>
            <span>{selectedVlog.reading_time}</span>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden aspect-video shadow-xl">
          <img src={selectedVlog.image} alt={selectedVlog.title} className="w-full h-full object-cover" />
        </div>
        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-6">
          <p className="font-semibold text-lg text-slate-900">{selectedVlog.excerpt}</p>
          <div className="whitespace-pre-line">{selectedVlog.content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Expert Knowledge</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Sisco Vlog & Articles</h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Stay ahead with professional insights on AI tools, digital marketing strategies, UI/UX design, and media career guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {vlogs.map((v: any) => (
          <div
            key={v.id}
            onClick={() => setSelectedVlog(v)}
            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video overflow-hidden">
                <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {v.category}
                </span>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center space-x-3 text-xs text-slate-400 font-semibold">
                  <span>{v.date}</span>
                  <span>•</span>
                  <span>{v.reading_time}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition leading-snug">{v.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">{v.excerpt}</p>
              </div>
            </div>
            <div className="p-8 pt-0 flex items-center justify-between text-sm font-bold text-blue-600">
              <span>Read Article</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. NOTIFICATIONS VIEW
function NotificationsView({ notifications }: any) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Announcements</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Academy Notifications</h1>
        <p className="text-slate-600 text-sm">Important updates regarding examinations, timetables, materials, and campus events.</p>
      </div>

      <div className="space-y-4">
        {notifications.map((n: any) => (
          <div key={n.id} className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{n.category}</span>
              <span className="text-xs text-slate-400 font-medium">{n.date}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{n.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{n.content}</p>
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
              <span>Target: <strong className="text-slate-800">{n.target}</strong></span>
              <span className="text-emerald-600 font-bold">Official Announcement</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 7. CONTACT VIEW
function ContactView({ showToast }: any) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', course: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Enquiry submitted successfully! Our counselor will contact you soon.');
        setFormData({ name: '', email: '', phone: '', course: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma', message: '' });
      } else {
        showToast(data.error || 'Failed to submit enquiry.');
      }
    } catch (err) {
      showToast('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Get In Touch</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Contact Sisco Media School</h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Have questions about our courses, campuses, or admissions? Reach out to our team today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info & Campuses */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
            <h3 className="text-2xl font-black text-slate-900">Our Campuses</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Calicut Campus</h4>
                  <p className="text-slate-600 text-sm">Mavoor Road, Calicut, Kerala</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Perinthalmanna Campus</h4>
                  <p className="text-slate-600 text-sm">Near Jubilee Hospital, Perinthalmanna, Kerala</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#07152F] text-white p-8 rounded-3xl shadow-xl space-y-6">
            <h3 className="text-2xl font-black">Direct WhatsApp Support</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Connect instantly with our admissions desk on WhatsApp for instant brochure downloads and fee details.
            </p>
            <a
              href="https://wa.me/918089412111"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg transition"
            >
              <Phone className="w-5 h-5" />
              <span>Chat on WhatsApp: +91 80894 12111</span>
            </a>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">Send an Enquiry</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Interested Course</label>
                <select
                  value={formData.course}
                  onChange={e => setFormData({ ...formData, course: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                >
                  <option value="8-Month Full Stack AI Digital Marketing & Multimedia Diploma">8-Month Full Stack AI Digital Marketing & Multimedia Diploma</option>
                  <option value="Professional Certificate in AI & Digital Marketing">Professional Certificate in AI & Digital Marketing</option>
                  <option value="Professional Certificate in Video Production & Editing">Professional Certificate in Video Production & Editing</option>
                  <option value="Professional Certificate in Graphic Design & UI/UX">Professional Certificate in Graphic Design & UI/UX</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Message / Query</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  placeholder="Ask about batch timings, fee installments, or campus details..."
                ></textarea>
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// 8. STUDENT LOGIN VIEW
function StudentLogin({ setUser, setCurrentView, showToast }: any) {
  const [emailOrId, setEmailOrId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrId, password })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        showToast(`Welcome back, ${data.user.name}!`);
        setCurrentView(data.user.role === 'admin' ? 'admin-dashboard' : 'student-dashboard');
      } else {
        showToast(data.error || 'Invalid credentials.');
      }
    } catch (err) {
      showToast('Login failed. Please check network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-100 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white font-black shadow-lg">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Student Portal Login</h2>
          <p className="text-slate-500 text-xs">Access your courses, materials, and marks.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Student ID or Email</label>
            <input
              type="text"
              required
              value={emailOrId}
              onChange={e => setEmailOrId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              placeholder="SIS2026001 or student@siscomediaschool.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition"
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center space-y-2">
          <p className="text-xs text-slate-500">
            Don't have an account yet?{' '}
            <button onClick={() => setCurrentView('student-register')} className="text-blue-600 font-bold hover:underline">Register Now</button>
          </p>
          <p className="text-xs text-slate-400">
            Demo Student ID: <strong className="text-slate-600">SIS2026001</strong> / <strong className="text-slate-600">student123</strong>
          </p>
          <div className="pt-2">
            <button onClick={() => setCurrentView('admin-login')} className="text-xs text-slate-500 hover:text-blue-600 font-semibold">Switch to Admin Login →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 9. STUDENT REGISTRATION VIEW
function StudentRegister({ courses, setUser, setCurrentView, showToast }: any) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Male',
    address: '',
    course_id: courses[0]?.id || 'crs_1',
    campus: 'Calicut',
    password: '',
    confirmPassword: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        showToast(`Registration successful! Your Student ID is ${data.user.id}`);
        setCurrentView('student-dashboard');
      } else {
        showToast(data.error || 'Registration failed.');
      }
    } catch (err) {
      showToast('Network error during registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-slate-100 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Admissions 2026</span>
          <h2 className="text-3xl font-black text-slate-900">Student Registration</h2>
          <p className="text-slate-500 text-sm">Join Sisco Media School and get your unique Student ID instantly.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                placeholder="Rahul Kumar"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                placeholder="rahul@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Phone Number</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                placeholder="+91 9876543210"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Date of Birth</label>
              <input
                type="date"
                required
                value={formData.dob}
                onChange={e => setFormData({ ...formData, dob: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Gender</label>
              <select
                value={formData.gender}
                onChange={e => setFormData({ ...formData, gender: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Select Course</label>
              <select
                value={formData.course_id}
                onChange={e => setFormData({ ...formData, course_id: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              >
                {courses.map((c: any) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Campus</label>
              <select
                value={formData.campus}
                onChange={e => setFormData({ ...formData, campus: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              >
                <option value="Calicut">Calicut Campus</option>
                <option value="Perinthalmanna">Perinthalmanna Campus</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Address</label>
            <textarea
              rows={2}
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              placeholder="Enter your residential address..."
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Confirm Password</label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition"
          >
            {submitting ? 'Registering Account...' : 'Complete Registration & Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}

// 10. ADMIN LOGIN VIEW
function AdminLogin({ setUser, setCurrentView, showToast }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrId: email, password })
      });
      const data = await res.json();
      if (data.success && data.user.role === 'admin') {
        setUser(data.user);
        showToast('Welcome, Admin Principal!');
        setCurrentView('admin-dashboard');
      } else {
        showToast('Invalid admin credentials.');
      }
    } catch (err) {
      showToast('Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-100 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#0B1F4B] rounded-2xl mx-auto flex items-center justify-center text-white font-black shadow-lg">
            <ShieldCheck className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Admin Portal Login</h2>
          <p className="text-slate-500 text-xs">Authorized institutional personnel only.</p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              placeholder="admin@siscomediaschool.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B1F4B] hover:bg-blue-900 text-white py-3.5 rounded-xl font-bold shadow-lg transition"
          >
            {loading ? 'Authenticating...' : 'Access Admin Dashboard'}
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center space-y-2">
          <p className="text-xs text-slate-400">
            Demo Admin: <strong className="text-slate-600">admin@siscomediaschool.com</strong> / <strong className="text-slate-600">admin123</strong>
          </p>
          <div className="pt-2">
            <button onClick={() => setCurrentView('student-login')} className="text-xs text-blue-600 font-semibold hover:underline">← Back to Student Login</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 11. STUDENT DASHBOARD
function StudentDashboard({ user, materials, textbooks, notifications, courses, showToast }: any) {
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'course' | 'materials' | 'textbooks' | 'marks' | 'notifications' | 'certificates'>('overview');
  const [studentMarks, setStudentMarks] = useState<any[]>([]);
  const [studentVivas, setStudentVivas] = useState<any[]>([]);

  useEffect(() => {
    if (user?.id) {
      fetch(`/api/exam-marks?student_id=${user.id}`).then(r => r.json()).then(setStudentMarks);
      fetch(`/api/viva-marks?student_id=${user.id}`).then(r => r.json()).then(setStudentVivas);
    }
  }, [user]);

  const course = courses.find((c: any) => c.id === user?.course_id) || courses[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-2 bg-white p-6 rounded-3xl shadow-lg border border-slate-100 h-fit">
          <div className="text-center pb-6 border-b border-slate-100 space-y-2">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white text-2xl font-black shadow-lg">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{user?.name}</h3>
              <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{user?.id}</span>
            </div>
          </div>
          <nav className="space-y-1 pt-2">
            {[
              { id: 'overview', label: 'Dashboard', icon: Globe },
              { id: 'profile', label: 'My Profile', icon: User },
              { id: 'course', label: 'My Course', icon: BookOpen },
              { id: 'materials', label: 'Study Materials', icon: FileText },
              { id: 'textbooks', label: 'Textbooks', icon: Layers },
              { id: 'marks', label: 'Exam & Viva Marks', icon: Award },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'certificates', label: 'Certificates', icon: ShieldCheck }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Panel */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#07152F] to-[#0B1F4B] text-white p-8 rounded-3xl shadow-xl space-y-4">
                <span className="bg-blue-500/25 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold">Student Dashboard</span>
                <h1 className="text-3xl font-black">Welcome back, {user?.name}!</h1>
                <p className="text-slate-300 text-sm">Campus: <strong className="text-white">{user?.campus}</strong> | Course: <strong className="text-white">{course?.title}</strong></p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Course Progress</span>
                  <div className="text-3xl font-black text-slate-900">65%</div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[65%]"></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Exams Passed</span>
                  <div className="text-3xl font-black text-emerald-600">{studentMarks.length}</div>
                  <span className="text-xs text-slate-500">All results published successfully</span>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Notifications</span>
                  <div className="text-3xl font-black text-blue-600">{notifications.length}</div>
                  <span className="text-xs text-slate-500">New academy announcements</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Student Profile Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Student ID</span><strong>{user?.id}</strong></div>
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Full Name</span><strong>{user?.name}</strong></div>
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Email Address</span><strong>{user?.email}</strong></div>
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Phone Number</span><strong>{user?.phone || 'N/A'}</strong></div>
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Campus</span><strong>{user?.campus}</strong></div>
                <div><span className="text-slate-400 block text-xs font-bold uppercase">Date of Birth</span><strong>{user?.dob || 'N/A'}</strong></div>
              </div>
            </div>
          )}

          {activeTab === 'course' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">{course?.title}</h2>
              <p className="text-slate-600 text-sm leading-relaxed">{course?.description}</p>
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">Complete Module Curriculum</h3>
                <div className="space-y-2">
                  {course?.modules?.map((m: string, i: number) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl text-sm font-semibold text-slate-800 border border-slate-100">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Study Materials & Notes</h2>
              <div className="space-y-4">
                {materials.map((m: any) => (
                  <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{m.category}</span>
                      <h4 className="font-bold text-slate-900 text-base mt-1">{m.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{m.description} ({m.file_size})</p>
                    </div>
                    <button
                      onClick={() => showToast(`Secure signed download started for: ${m.title}`)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center space-x-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'textbooks' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Assigned Textbooks</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {textbooks.map((txt: any) => (
                  <div key={txt.id} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <img src={txt.cover_image} alt={txt.title} className="w-full h-40 object-cover rounded-xl" />
                      <h4 className="font-bold text-slate-900 text-lg">{txt.title}</h4>
                      <p className="text-xs text-slate-500">Author: {txt.author} | {txt.edition}</p>
                    </div>
                    <button
                      onClick={() => showToast(`Secure textbook download started: ${txt.title}`)}
                      className="w-full bg-[#0B1F4B] hover:bg-blue-900 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Textbook ({txt.file_size})</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'marks' && (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
                <h2 className="text-2xl font-black text-slate-900">Exam Results</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs uppercase">
                        <th className="pb-3">Subject / Exam</th>
                        <th className="pb-3">Marks</th>
                        <th className="pb-3">Percentage</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {studentMarks.map((m: any) => (
                        <tr key={m.id}>
                          <td className="py-4 font-bold text-slate-900">{m.subject} <span className="block text-xs text-slate-400 font-normal">{m.exam_name}</span></td>
                          <td className="py-4 font-semibold">{m.marks_obtained} / {m.max_marks}</td>
                          <td className="py-4 font-bold text-blue-600">{m.percentage}%</td>
                          <td className="py-4"><span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">{m.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
                <h2 className="text-2xl font-black text-slate-900">Viva Voce Results</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs uppercase">
                        <th className="pb-3">Module</th>
                        <th className="pb-3">Marks</th>
                        <th className="pb-3">Percentage</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {studentVivas.map((v: any) => (
                        <tr key={v.id}>
                          <td className="py-4 font-bold text-slate-900">{v.module}</td>
                          <td className="py-4 font-semibold">{v.marks_obtained} / {v.max_marks}</td>
                          <td className="py-4 font-bold text-blue-600">{v.percentage}%</td>
                          <td className="py-4"><span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{v.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Relevant Notifications</h2>
              <div className="space-y-4">
                {notifications.map((n: any) => (
                  <div key={n.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{n.category}</span>
                      <span className="text-xs text-slate-400">{n.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900">{n.title}</h4>
                    <p className="text-slate-600 text-xs">{n.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6 text-center py-16">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full mx-auto flex items-center justify-center">
                <Award className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-950">Professional Diploma Certificate</h2>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Your verified digital certificate will be unlocked and available for download upon successful completion of your course modules, exams, and viva evaluations.
              </p>
              <button onClick={() => showToast('Certificate verification is pending final graduation review.')} className="bg-slate-100 text-slate-800 px-6 py-3 rounded-xl font-bold text-xs">
                Request Status Check
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 12. ADMIN DASHBOARD
function AdminDashboard({ students, courses, materials, textbooks, examMarks, vivaMarks, notifications, projects, vlogs, enquiries, stats, fetchData, showToast }: any) {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'courses' | 'materials' | 'marks' | 'notifications' | 'projects' | 'vlogs' | 'enquiries'>('overview');

  // Form states for adding items
  const [newMatTitle, setNewMatTitle] = useState('');
  const [newMatDesc, setNewMatDesc] = useState('');
  const [newMatCat, setNewMatCat] = useState('PDF Notes');

  const handleAddMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/materials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newMatTitle, description: newMatDesc, category: newMatCat, file_type: 'PDF', file_size: '5.0 MB' })
      });
      const data = await res.json();
      if (data.success) {
        showToast('Study material uploaded successfully!');
        setNewMatTitle('');
        setNewMatDesc('');
        fetchData();
      }
    } catch (e) {
      showToast('Failed to upload material.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Admin Sidebar */}
        <div className="lg:col-span-3 space-y-2 bg-[#07152F] text-white p-6 rounded-3xl shadow-xl h-fit">
          <div className="pb-6 border-b border-blue-900/60 space-y-1">
            <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Admin Portal</span>
            <h3 className="font-black text-lg">Principal Control</h3>
          </div>
          <nav className="space-y-1 pt-2">
            {[
              { id: 'overview', label: 'Dashboard Stats', icon: Globe },
              { id: 'students', label: 'Students Directory', icon: Users },
              { id: 'courses', label: 'Course Management', icon: BookOpen },
              { id: 'materials', label: 'Study Materials', icon: FileText },
              { id: 'marks', label: 'Exam & Viva Marks', icon: Award },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'projects', label: 'Projects Gallery', icon: Sparkles },
              { id: 'vlogs', label: 'Vlog CMS', icon: Video },
              { id: 'enquiries', label: 'Enquiries', icon: Send }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Admin Main Content */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-[#0B1F4B] text-white p-8 rounded-3xl shadow-xl space-y-4">
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold">Admin Principal Dashboard</span>
                <h1 className="text-3xl font-black">Sisco Media School Management</h1>
                <p className="text-slate-300 text-sm">Monitor student registrations, publish results, upload study materials, and manage academy operations across Calicut and Perinthalmanna.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Total Students</span>
                  <div className="text-3xl font-black text-slate-900">{stats.total_students || 0}</div>
                  <span className="text-xs text-emerald-600 font-semibold">Active enrollments</span>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Active Courses</span>
                  <div className="text-3xl font-black text-blue-600">{stats.active_courses || 0}</div>
                  <span className="text-xs text-slate-500">Diplomas & Certificates</span>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Pending Enquiries</span>
                  <div className="text-3xl font-black text-amber-600">{stats.pending_enquiries || 0}</div>
                  <span className="text-xs text-slate-500">Requires counseling follow-up</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Student Management Directory</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 text-xs uppercase">
                      <th className="pb-3">Student ID</th>
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Campus</th>
                      <th className="pb-3">Phone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((s: any) => (
                      <tr key={s.id}>
                        <td className="py-4 font-mono font-bold text-blue-600">{s.id}</td>
                        <td className="py-4 font-bold text-slate-900">{s.name}</td>
                        <td className="py-4 text-slate-600">{s.email}</td>
                        <td className="py-4"><span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{s.campus}</span></td>
                        <td className="py-4 text-slate-600">{s.phone || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Course Management</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {courses.map((c: any) => (
                  <div key={c.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{c.category}</span>
                    <h4 className="font-bold text-slate-900 text-lg">{c.title}</h4>
                    <p className="text-xs text-slate-600">{c.duration} | {c.price}</p>
                    <div className="pt-2 flex justify-end space-x-2">
                      <button onClick={() => showToast(`Course updated: ${c.title}`)} className="bg-blue-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold">Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
                <h2 className="text-2xl font-black text-slate-900">Upload Study Material</h2>
                <form onSubmit={handleAddMaterial} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Title</label>
                      <input
                        type="text"
                        required
                        value={newMatTitle}
                        onChange={e => setNewMatTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                        placeholder="e.g. Advanced DaVinci Resolve Color Grading PDF"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Category</label>
                      <select
                        value={newMatCat}
                        onChange={e => setNewMatCat(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      >
                        <option value="PDF Notes">PDF Notes</option>
                        <option value="Course Materials">Course Materials</option>
                        <option value="Marketing Resources">Marketing Resources</option>
                        <option value="Design Resources">Design Resources</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Description</label>
                    <textarea
                      rows={2}
                      required
                      value={newMatDesc}
                      onChange={e => setNewMatDesc(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      placeholder="Enter description..."
                    ></textarea>
                  </div>
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md">
                    Publish Study Material
                  </button>
                </form>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
                <h2 className="text-2xl font-black text-slate-900">Existing Uploaded Materials</h2>
                <div className="space-y-3">
                  {materials.map((m: any) => (
                    <div key={m.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{m.title}</h4>
                        <span className="text-xs text-slate-500">{m.category} | {m.file_size}</span>
                      </div>
                      <button onClick={async () => {
                        await fetch(`/api/materials/${m.id}`, { method: 'DELETE' });
                        showToast('Material deleted.');
                        fetchData();
                      }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'marks' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Exam & Viva Marks Management</h2>
              <p className="text-slate-600 text-sm">Admins can enter, edit, and publish exam and viva marks for students. Published marks reflect instantly in student dashboards.</p>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-slate-900">Publish New Exam Mark</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input type="text" placeholder="Student ID (e.g. SIS2026001)" className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs" />
                  <input type="text" placeholder="Subject Name" className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs" />
                  <input type="number" placeholder="Marks Obtained / 100" className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs" />
                </div>
                <button onClick={() => showToast('Mark published successfully!')} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold">
                  Publish Result
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Notification Management</h2>
              <div className="space-y-4">
                {notifications.map((n: any) => (
                  <div key={n.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-200">
                    <div>
                      <span className="text-xs font-bold text-blue-600">{n.category}</span>
                      <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                      <p className="text-xs text-slate-500">{n.content}</p>
                    </div>
                    <button onClick={async () => {
                      await fetch(`/api/notifications/${n.id}`, { method: 'DELETE' });
                      showToast('Notification deleted.');
                      fetchData();
                    }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Student Projects Gallery CMS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((p: any) => (
                  <div key={p.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{p.title}</h4>
                      <span className="text-xs text-slate-500">By {p.student_name} ({p.category})</span>
                    </div>
                    <button onClick={async () => {
                      await fetch(`/api/projects/${p.id}`, { method: 'DELETE' });
                      showToast('Project deleted.');
                      fetchData();
                    }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'vlogs' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Vlog / Blog CMS</h2>
              <div className="space-y-4">
                {vlogs.map((v: any) => (
                  <div key={v.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-200">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{v.title}</h4>
                      <span className="text-xs text-slate-500">{v.category} | {v.author}</span>
                    </div>
                    <button onClick={async () => {
                      await fetch(`/api/vlogs/${v.id}`, { method: 'DELETE' });
                      showToast('Vlog article deleted.');
                      fetchData();
                    }} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-black text-slate-900">Contact & Student Enquiries</h2>
              <div className="space-y-4">
                {enquiries.map((e: any) => (
                  <div key={e.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{e.status}</span>
                      <span className="text-xs text-slate-400">{e.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900">{e.name} ({e.phone})</h4>
                    <p className="text-xs text-blue-600 font-semibold">Interested Course: {e.course}</p>
                    <p className="text-xs text-slate-600">{e.message}</p>
                    <div className="pt-2">
                      <a href={`https://wa.me/?text=Hello%20${encodeURIComponent(e.name)},%20regarding%20your%20enquiry%20at%20Sisco%20Media%20School...`} target="_blank" rel="noreferrer" className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-xl font-bold inline-flex items-center space-x-1">
                        <Phone className="w-3.5 h-3.5" />
                        <span>Reply on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
