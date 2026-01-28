import React, { useState } from 'react';
import { MapPin, Users, FileText, Send, Menu, X, Clock, Award, User, Globe, ChevronRight, CalendarDays, CheckCircle2, ExternalLink } from 'lucide-react';

const ConferenceWeb = () => {
  // --- State Management ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHostDetails, setShowHostDetails] = useState(false);

  // --- Event Handlers ---
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const schedule = [
    { time: "08:30 - 09:00", event: "Registration", speaker: "-", location: "Conference Hall Foyer" },
    { time: "09:00 - 09:10", event: "Opening Remark", speaker: "Host", location: "Main Auditorium" },
    { time: "09:10 - 09:45", event: "Keynote Speech 1: Topic TBD", speaker: "Prof. from CSMU (Taiwan)", location: "Main Auditorium" },
    { time: "09:45 - 10:20", event: "Keynote Speech 2: Mass Spectrum Technology", speaker: "Prof. Kenji Nakayama (NUHW)", location: "Main Auditorium" },
    { time: "10:20 - 10:40", event: "Coffee Break & Poster Viewing", speaker: "-", location: "Exhibition Area" },
    { time: "10:40 - 11:15", event: "Keynote Speech 3: Epigenetic Biomarkers of Ageing", speaker: "Prof. Chanachai Sae-Lee (CU)", location: "Main Auditorium" },
    { time: "11:15 - 11:50", event: "Keynote Speech 4: Sequencing Technology", speaker: "Prof. Nattapong Langsiri (CU)", location: "Main Auditorium" },
    { time: "11:50 - 12:00", event: "Morning Closing & Gift Exchange", speaker: "All Faculty", location: "Main Auditorium" },
    { time: "12:00 - 13:30", event: "Networking Lunch", speaker: "-", location: "Dining Hall" },
    { time: "13:30 - 15:35", event: "Students Forum", speaker: "Student Representatives", location: "Main Auditorium" },
    { time: "15:35 - 16:00", event: "General Discussion and Faculty Feedback", speaker: "All Participants", location: "Main Auditorium" },
    { time: "16:00 - 16:30", event: "Closing Ceremony & Awards", speaker: "CSMU Dean & Guests", location: "Main Auditorium" },
    { time: "16:30 - ", event: "Farewell Party", speaker: "-", location: "TBD" }
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen relative">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Globe size={24} />
              </div>
              <span className="font-bold text-xl text-blue-900 leading-tight">
                2026 Int'l MT<br/><span className="text-sm font-normal text-slate-600">Exchange Conference</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-slate-600 hover:text-blue-600 font-medium transition">Home</a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition">About</a>
              <a href="#agenda" className="text-slate-600 hover:text-blue-600 font-medium transition">Agenda</a>
              <a href="#speakers" className="text-slate-600 hover:text-blue-600 font-medium transition">Speakers</a>
              <a href="#submission" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition shadow-sm">
                Submit Abstract
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-blue-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 pb-4 shadow-lg">
            <a href="#home" onClick={toggleMenu} className="block px-6 py-3 text-slate-600 hover:bg-slate-50">Home</a>
            <a href="#about" onClick={toggleMenu} className="block px-6 py-3 text-slate-600 hover:bg-slate-50">About</a>
            <a href="#agenda" onClick={toggleMenu} className="block px-6 py-3 text-slate-600 hover:bg-slate-50">Agenda</a>
            <a href="#speakers" onClick={toggleMenu} className="block px-6 py-3 text-slate-600 hover:bg-slate-50">Speakers</a>
            <a href="#submission" onClick={toggleMenu} className="block px-6 py-3 text-blue-600 font-bold hover:bg-slate-50">Submit Abstract</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 mb-10 md:mb-0">
            <div className="inline-block bg-blue-700/50 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-blue-500/30">
              March 13, 2026 • Taichung, Taiwan
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Empowering Future <br/>
              <span className="text-blue-300">Medical Technology</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
              Join students and faculty from Taiwan, Japan, and Thailand for a premier academic exchange exploring the next generation of clinical engineering and biotechnology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#submission" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition shadow-lg text-center flex items-center justify-center gap-2">
                <FileText size={20} />
                Call for Abstracts
              </a>
              <a href="#agenda" className="border border-blue-400 text-blue-100 px-8 py-3 rounded-lg font-medium hover:bg-blue-800/50 transition text-center">
                View Agenda
              </a>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
             {/* Decorative abstract shape resembling connectivity/science */}
             <div className="relative w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
             <div className="absolute w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 top-20 right-20"></div>
             <div className="relative bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl max-w-sm text-center">
                <h3 className="text-2xl font-bold mb-2">Countdown</h3>
                <div className="text-5xl font-mono font-bold text-blue-300 mb-2">Day 5</div>
                <p className="text-blue-100 text-sm uppercase tracking-widest">Conference Symposium</p>
             </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">About the Conference</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
              The 2026 International MT Students' Academic Exchange Conference is a collaborative platform designed to foster professional networking and academic synergy among the next generation of healthcare professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Host Organizer</h3>
              <div className="flex items-center gap-2 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-6 h-4 border border-slate-100 shadow-sm flex-shrink-0">
                  <rect width="900" height="600" fill="#FE0000"/>
                  <rect width="450" height="300" fill="#000095"/>
                  <circle cx="225" cy="150" r="100" fill="#FFFFFF"/>
                  <path d="M225,66.12l13.67,42.08l44.24-14.37l-27.34,35.16l44.24,14.38l-44.24,14.37l27.34,35.16L238.67,178.53L225,220.61l-13.67-42.08l-44.24,14.37l27.34-35.16l-44.24-14.37l44.24-14.38l-27.34-35.16l44.24,14.37L225,66.12z" fill="#FFFFFF"/> 
                </svg>
                <p className="text-slate-600 font-semibold">Chung Shan Medical University (CSMU)</p>
              </div>
              <p className="text-slate-500 text-sm mt-2 mb-4">Department of Medical Laboratory and Biotechnology</p>
              
              <button 
                onClick={() => setShowHostDetails(!showHostDetails)}
                className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"
              >
                {showHostDetails ? "Show Less" : "Learn More"} <ChevronRight size={14} className={`transition-transform ${showHostDetails ? 'rotate-90' : ''}`} />
              </button>

              {showHostDetails && (
                <div className="mt-4 pt-4 border-t border-slate-200 text-sm text-slate-600 space-y-3 animate-fade-in">
                  <div>
                    <strong className="block text-slate-800 mb-1">Co-Organizers:</strong>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>College of Medical Science and Technology</li>
                      <li>Office of International Affairs</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="block text-slate-800 mb-1">Campus Highlights:</strong>
                    <p>Located in Taichung, CSMU is a premier medical institution integrating education with the advanced CSMU Hospital.</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Participating Partners</h3>
              <ul className="text-slate-600 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-6 h-4 border border-slate-100 shadow-sm flex-shrink-0">
                    <rect width="900" height="600" fill="#ffffff"/>
                    <circle cx="450" cy="300" r="180" fill="#bc002d"/>
                  </svg>
                  <span>Niigata University of Health and Welfare (Japan)</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-6 h-4 border border-slate-100 shadow-sm flex-shrink-0">
                    <rect width="900" height="600" fill="#ED1C24"/>
                    <rect y="100" width="900" height="400" fill="#FFFFFF"/>
                    <rect y="200" width="900" height="200" fill="#241D4F"/>
                  </svg>
                  <span>Chulalongkorn University (Thailand)</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Venue</h3>
              <p className="text-slate-600 font-semibold">CSMU Main Campus</p>
              <p className="text-slate-500 text-sm mt-2">No. 110, Sec. 1, Jianguo N. Rd., South Dist., Taichung City, Taiwan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda Section */}
      <section id="agenda" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
             <h2 className="text-3xl font-bold text-slate-900">Symposium Agenda (Tentative)</h2>
             <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold">March 13, 2026</span>
          </div>

          <div className="space-y-4">
            {schedule.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row hover:border-blue-300 transition group">
                <div className="md:w-1/4 flex items-center mb-4 md:mb-0">
                  <div className="flex items-center text-blue-600 font-bold font-mono">
                    <Clock size={18} className="mr-2" />
                    {item.time}
                  </div>
                </div>
                <div className="md:w-3/4 md:pl-6 md:border-l border-slate-100">
                  <h4 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition">{item.event}</h4>
                  <div className="flex flex-col sm:flex-row sm:items-center mt-2 text-sm text-slate-500 gap-4">
                    <span className="flex items-center gap-1"><User size={14}/> {item.speaker}</span>
                    <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-slate-500"><MapPin size={14}/> {item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section id="speakers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Keynote Speakers</h2>
            <p className="text-slate-600">Distinguished faculty sharing insights on the future of Medical Technology.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "To Be Announced", uni: "CSMU, Taiwan", title: "Host Faculty", area: "Medical Technology" },
              { name: "Prof. Kenji Nakayama", uni: "NUHW, Japan", title: "Visiting Professor", area: "Mass spectrum technology" },
              { name: "Prof. Chanachai Sae-Lee", uni: "Chulalongkorn, Thailand", title: "Visiting Professor", area: "Epigenetic Biomarkers of Ageing" },
              { name: "Prof. Nattapong Langsiri", uni: "Chulalongkorn, Thailand", title: "Visiting Professor", area: "Sequencing Technology" }
            ].map((speaker, i) => (
              <div key={i} className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-48 bg-slate-200 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent z-10"></div>
                    <User size={64} className="text-slate-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{speaker.name}</h3>
                  <p className="text-blue-600 text-sm font-medium mb-3">{speaker.uni}</p>
                  <div className="w-full h-px bg-slate-100 mb-3"></div>
                  <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Role</p>
                  <p className="text-slate-700 text-sm mb-2">{speaker.title}</p>
                  <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Focus Area</p>
                  <p className="text-slate-700 text-sm">{speaker.area}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Section */}
      <section id="submission" className="py-20 bg-blue-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Submission Guidelines Block */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 border border-blue-100">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-2">
              <FileText className="text-blue-600" /> Call for Papers: Submission Guidelines
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-600" /> Topics & Scope
                  </h3>
                  <div className="text-sm text-slate-600 leading-relaxed pl-6">
                    We welcome submissions on any interesting topic related to:
                    <ul className="list-disc pl-4 mt-1 space-y-1">
                      <li>Medical Laboratory Science</li>
                      <li>Biotechnology</li>
                      <li>Precision Medicine in Clinical Diagnosis</li>
                      <li>AI-driven Dry Lab Research</li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-600" /> Format Requirements
                  </h3>
                  <ul className="text-sm text-slate-600 list-disc pl-10 space-y-1">
                    <li><strong>Word Limit:</strong> &lt; 350 words</li>
                    <li><strong>Structure:</strong> Must include Background, Materials & Methods, Results, and Conclusion.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4 bg-blue-50/50 p-6 rounded-xl border border-blue-100">
                 <div>
                    <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                      <CalendarDays size={18} className="text-blue-600" /> Key Dates
                    </h3>
                    <ul className="text-sm text-slate-600 space-y-2 pl-6">
                      <li className="flex justify-between">
                        <span>Submission Deadline:</span>
                        <span className="font-bold text-blue-900">2026/02/21</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Acceptance Notice:</span>
                        <span className="font-bold text-blue-900">2026/02/28</span>
                      </li>
                    </ul>
                    <p className="text-xs text-slate-500 mt-2 pl-6 italic">
                      * Results announced after review by the Conference Board.
                    </p>
                 </div>

                 <div className="pt-2 border-t border-blue-200">
                    <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                       <Award size={18} className="text-orange-500" /> Note
                    </h3>
                    <p className="text-sm text-slate-700 pl-6">
                      Outstanding abstracts will be selected for <span className="font-bold text-blue-700">Oral Presentation</span> at the Student Forum.
                    </p>
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to Submit?</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Please click the button below to fill out the submission form via Google Forms. 
              Ensure your abstract is ready according to the guidelines above.
            </p>
            
            <a 
              href="https://forms.gle/AFRgPhqknZyeBFEa7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold py-4 px-8 rounded-full hover:bg-blue-700 transition shadow-lg transform hover:-translate-y-1"
            >
              Submit Abstract via Google Form <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 text-white mb-4">
                <Globe size={24} />
                <span className="font-bold text-lg">2026 Int'l MT Conference</span>
              </div>
              <p className="text-sm leading-relaxed">
                Connecting future leaders in medical technology through academic exchange and cultural understanding.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><User size={16}/> Prof. Yu-Wei Chang</li>
                <li className="flex items-center gap-2"><Send size={16}/> ywchang@csmu.edu.tw</li>
                <li className="flex items-center gap-2"><MapPin size={16}/> Chung Shan Medical University</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <div className="flex flex-col space-y-2 text-sm">
                <a href="#home" className="hover:text-white transition">Back to Top</a>
                <a href="#agenda" className="hover:text-white transition">Conference Agenda</a>
                <a href="#submission" className="hover:text-white transition">Submit Abstract</a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-xs">
            <p>&copy; 2026 Chung Shan Medical University. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ConferenceWeb;