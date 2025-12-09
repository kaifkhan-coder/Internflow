import React, { useState } from 'react';
import { BookOpen, Code, Terminal, Users, Cpu, Globe, ArrowRight, CheckCircle, Menu, X, MessageCircle, Phone, Mail, MapPin, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import Image from './Khan-Kaif.jpeg';
<link rel="icon" type="image/x-icon" href="InternFlow.jpeg" />
interface PublicProps {
  view: string;
  onChangeView: (view: string) => void;
}

export const PublicLayout: React.FC<PublicProps> = ({ view, onChangeView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ['Home', 'About', 'Services', 'Education', 'Contact'];

  const renderContent = () => {
    switch(view) {
      case 'home': return <Home onChangeView={onChangeView} />;
      case 'about': return <About />;
      case 'services': return <Services />;
      case 'education': return <Education />;
      case 'contact': return <Contact />;
      default: return <Home onChangeView={onChangeView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white relative">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-darker/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => onChangeView('home')}>
              <Cpu className="h-8 w-8 text-primary animate-pulse" />
              <span className="ml-2 text-xl font-bold tracking-wider">Intern<span className="text-primary">Flow</span></span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => onChangeView(item.toLowerCase())}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      view === item.toLowerCase() ? 'bg-primary text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-white p-2"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-darker border-b border-white/10 animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    onChangeView(item.toLowerCase());
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    view === item.toLowerCase() ? 'bg-primary text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {renderContent()}
      </main>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919326865425?text=Hello,%20I%20am%20interested%20in%20inquiring%20about%20the%20internship%20programs%20offered%20at%20InternFlow."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg shadow-green-900/20 transition-transform hover:scale-110 flex items-center gap-2"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="font-bold hidden md:inline">Chat on WhatsApp</span>
      </a>

      {/* Footer */}
      <footer className="bg-darker py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2025 InternFlow. Empowering the next generation of tech leaders.</p>
        </div>
      </footer>
    </div>
  );
};

const Home: React.FC<{onChangeView: (v:string)=>void}> = ({ onChangeView }) => (
  <div className="flex flex-col items-center justify-center min-h-[90vh] text-center px-4 pb-20">
    {/* Hero Section */}
    <div className="animate-slide-up space-y-6 max-w-4xl mt-20">
      <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        Launch Your Tech Career
      </h1>
      <p className="text-xl md:text-2xl text-gray-300">
        Master Machine Learning, Web Development, and more with expert mentorship and AI-powered assistance.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <button onClick={() => onChangeView('contact')} className="px-8 py-4 bg-primary rounded-lg text-lg font-bold hover:bg-blue-600 transition shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
          Apply Now <ArrowRight className="w-5 h-5" />
        </button>
        <button onClick={() => onChangeView('education')} className="px-8 py-4 bg-white/10 backdrop-blur rounded-lg text-lg font-bold hover:bg-white/20 transition border border-white/20">
          Explore Courses
        </button>
      </div>
    </div>
    
    {/* Features Grid */}
    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full animate-fade-in delay-200">
       <FeatureCard icon={<Code />} title="Web Development" desc="Full stack MERN, Next.js, and modern UI/UX principles." />
       <FeatureCard icon={<Terminal />} title="Machine Learning" desc="Python, TensorFlow, PyTorch, and Data Science fundamentals." />
       <FeatureCard icon={<Users />} title="Master DSA" desc="Get guided and teach by mentors who actually teachs the DSA." />
    </div>

    {/* Why Choose Us */}
    <div className="mt-24 w-full max-w-6xl">
      <h2 className="text-3xl font-bold mb-12 text-white">Our Achievements</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Projects Completed", value: "10+", icon: "✅" },
          { label: "Core Developers", value: "3+", icon: "👨‍💻" },
          { label: "Technologies", value: "30+", icon: "🚀" },
          { label: "Students Trained", value: "1000+", icon: "🎓" }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 hover:bg-white/10 transition">
            <div className="text-4xl mb-3">{stat.icon}</div>
            <div className="text-xl font-bold text-primary mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, desc: string}> = ({ icon, title, desc }) => (
  <div className="p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:border-primary/50 transition duration-300">
    <div className="text-primary mb-4 w-12 h-12 flex items-center justify-center bg-primary/20 rounded-lg">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400">{desc}</p>
  </div>
);

const About: React.FC = () => (
  <div className="max-w-4xl mx-auto py-20 px-4 animate-slide-up">
    <h2 className="text-4xl font-bold mb-8 text-primary">About InternFlow</h2>
    
    <div className="bg-black/40 p-8 rounded-2xl border border-white/10 backdrop-blur-md mb-12">
      <p className="text-lg text-gray-300 leading-relaxed mb-6">
        InternFlow is bridging the gap between academic learning and industry requirements. We provide a structured environment where students can work on real-world projects under the guidance of experienced mentors.
      </p>
      <p className="text-lg text-gray-300 leading-relaxed">
        Our platform integrates cutting-edge AI tools to ensure that no query goes unanswered, while our human mentors provide the strategic oversight and code reviews necessary for true professional growth.
      </p>
    </div>

<div className="mb-16">
  <h2 className="text-3xl font-bold text-white mb-6">Projects</h2>

  <div className="space-y-4">
    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
      <h3 className="text-xl font-bold text-primary mb-2">
        Snap Solve Calculator
      </h3>
      <a
        href="https://github.com/kaifkhan-coder/Solve-Calculator"
        target="_blank"
        className="text-sm text-blue-400 hover:underline"
      >
        Explore Repo
      </a>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
      <h3 className="text-xl font-bold text-primary mb-2">
        AI Content Generator
      </h3>
      <a
        href="https://github.com/kaifkhan-coder/AI-Content-Generator"
        target="_blank"
        className="text-sm text-blue-400 hover:underline"
      >
        Explore Repo
      </a>
    </div>
  </div>
</div>

    {/* Founder/Lead Profile */}
<div className="space-y-10">
  
  {/* ===== Mentor 1 : Khan Kaif ===== */}
  <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center gap-8">
    
    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-xl flex-shrink-0 bg-gray-800">
      <img 
        src={Image}
        onError={(e) => {
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop";
        }}
        alt="Khan Mohammed Kaif"
        className="w-full h-full object-cover"
      />
    </div>

    <div className="text-center md:text-left flex-grow">
      <h3 className="text-2xl font-bold text-white mb-2">
        Khan Mohammed Kaif
      </h3>
      <p className="text-primary font-medium mb-4">
        Web Development Mentor
      </p>

      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
        {['React', 'HTML', 'CSS', 'Node.js', 'Database'].map(skill => (
          <span
            key={skill}
            className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/5"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Portfolio ONLY for Kaif */}
      <a
        href="https://68fce820d22b69add316060a--earnest-genie-e46231.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 rounded-lg transition-colors text-sm font-semibold"
      >
        <Globe className="w-4 h-4" />
        View Portfolio
        <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  </div>

  {/* ===== Mentor 2 : Khan Mujibullah ===== */}
  <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center gap-8">
    
    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-xl flex-shrink-0 bg-gray-800">
      <img 
        src="https://picsum.photos/300"
        onError={(e) => {
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop";
        }}
        alt="Khan Mujibullah"
        className="w-full h-full object-cover"
      />
    </div>

    <div className="text-center md:text-left flex-grow">
      <h3 className="text-2xl font-bold text-white mb-2">
        Khan Mujibullah
      </h3>
      <p className="text-primary font-medium mb-4">
        DSA Specialist Mentor & Expert
      </p>

      <div className="flex flex-wrap justify-center md:justify-start gap-2">
        {[
          'Arrays',
          'Linked List',
          'Stack',
          'Queue',
          'Sorting Algorithms',
          'DP',
          'Database'
        ].map(skill => (
          <span
            key={skill}
            className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/5"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* NO Portfolio for Mujibullah ✅ */}
    </div>
  </div>

</div>

  </div>
);

const Services: React.FC = () => (
  <div className="max-w-6xl mx-auto py-20 px-4 animate-slide-up">
    <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>
    <div className="grid md:grid-cols-2 gap-8">
      {[
        { t: 'Internship Programs', d: 'Structured 3-6 month programs with certification and live mentoring.' },
        { t: 'Student Projects', d: 'Small scale projects tailored for learning. Affordable rates starting ₹500 - ₹800.' },
        { t: 'Industrial Projects', d: 'Professional grade development for businesses and startups.' },
        { t: 'AI Learning Assistant', d: '24/7 doubts support using advanced LLMs.' },
        { t: 'Career Counseling', d: 'Resume building and mock interviews.' },
        { t: 'Project Reviews', d: 'Detailed code reviews and architectural guidance.' }
      ].map((s, i) => (
        <div key={i} className="flex items-start p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition">
          <CheckCircle className="text-secondary mr-4 w-6 h-6 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-bold mb-2 text-white">{s.t}</h3>
            <p className="text-gray-400">{s.d}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Education: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    { q: "Will I get a certificate after completion?", a: "Yes, You'll receive a verified internship certificate after completing all tasks." },
    { q: "Do I need prior experience?", a: "No, basic knowledge is enough. Our mentors guide you from scratch." },
    { q: "Are the internships Online or Offline?", a: "This internship is hybrid type. It means when needed then come, otherwise it's online." },
    { q: "How can I contact mentors?", a: "You can connect via our dashboard or email during your internship." }
  ];

  return (
    <div className="max-w-6xl mx-auto py-20 px-4 animate-slide-up">
      <h2 className="text-4xl font-bold mb-12 text-center">Available Courses</h2>
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {[
          { title: 'Full Stack Web', level: 'Intermediate', duration: '12 Weeks', tags: ['React', 'Node', 'SQL'] },
          { title: 'Data Science & ML', level: 'Advanced', duration: '16 Weeks', tags: ['Python', 'Pandas', 'Gemini API'] },
          { title: 'Cloud Computing', level: 'Beginner', duration: '8 Weeks', tags: ['AWS', 'Docker', 'K8s'] },
        ].map((c, i) => (
          <div key={i} className="bg-gradient-to-br from-white/5 to-white/0 p-6 rounded-2xl border border-white/10 hover:shadow-2xl hover:shadow-primary/20 transition flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold">{c.level}</span>
              <span className="text-gray-400 text-sm">{c.duration}</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">{c.title}</h3>
            <div className="flex flex-wrap gap-2 mt-4 mb-auto">
              {c.tags.map(t => <span key={t} className="text-xs bg-black/50 px-2 py-1 rounded text-gray-300">{t}</span>)}
            </div>
            <a 
              href={`https://wa.me/919326865425?text=Hello,%20I%20am%20interested%20in%20inquiring%20about%20the%20${encodeURIComponent(c.title)}%20course.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] rounded-lg font-bold text-white transition flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> Inquire on WhatsApp
            </a>
          </div>
        ))}
      </div>

      {/* Learning Path */}
      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-10 text-center text-white">Your Learning Path</h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-0">
          {[
            { step: "Step 1", title: "Enroll", icon: "📝" },
            { step: "Step 2", title: "Learn", icon: "📚" },
            { step: "Step 3", title: "Projects", icon: "💻" },
            { step: "Step 4", title: "Get Certificate", icon: "🏆" }
          ].map((item, idx, arr) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center p-6 bg-white/5 rounded-xl border border-white/10 w-48 text-center relative z-10">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-primary font-bold text-sm mb-1">{item.step}</div>
                <div className="font-bold text-xl">{item.title}</div>
              </div>
              {idx < arr.length - 1 && (
                <div className="hidden md:block w-16 h-1 bg-white/10 mx-2"></div>
              )}
              {idx < arr.length - 1 && (
                <div className="md:hidden text-2xl text-gray-500 my-2">↓</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              <button 
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-4 text-left font-medium hover:bg-white/5 transition"
              >
                <span>{idx + 1}. {faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              {openFaq === idx && (
                <div className="p-4 pt-0 text-gray-300 border-t border-white/5 animate-fade-in bg-black/20">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Contact: React.FC = () => (
  <div className="max-w-7xl mx-auto py-20 px-4 animate-slide-up">
    <h2 className="text-4xl font-bold mb-12 text-center">Get in Touch</h2>
    
    <div className="grid md:grid-cols-2 gap-12">
      {/* Contact Info */}
      <div className="space-y-8">
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
           <h3 className="text-2xl font-bold mb-6 text-primary">Contact Information</h3>
           
           <div className="space-y-6">
             <div className="flex items-start">
               <Mail className="w-6 h-6 text-secondary mr-4 mt-1" />
               <div>
                 <p className="text-sm text-gray-400 mb-1">Email</p>
                 <a href="mailto:khankaifcom551@gmail.com" className="text-lg hover:text-white transition">khankaifcom551@gmail.com</a>
               </div>
             </div>
             
             <div className="flex items-start">
               <Phone className="w-6 h-6 text-secondary mr-4 mt-1" />
               <div>
                 <p className="text-sm text-gray-400 mb-1">Phone / WhatsApp</p>
                 <a href="tel:9326865425" className="text-lg hover:text-white transition">+91 9326865425</a>
               </div>
             </div>

             <div className="flex items-start">
               <MapPin className="w-6 h-6 text-secondary mr-4 mt-1" />
               <div>
                 <p className="text-sm text-gray-400 mb-1">Location</p>
                 <p className="text-lg">Mumbai, Maharashtra, India</p>
               </div>
             </div>
           </div>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden border border-white/10 h-64 md:h-80 relative bg-gray-800">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.4404678014885!2d72.87059817497699!3d19.06251618213927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8ea90fa1b21%3A0xef249333a1ed3add!2sSunni%20Razavi%20Hari%20Masjid!5e1!3m2!1sen!2sin!4v1765257358164!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-black/40 p-8 rounded-2xl border border-white/10 backdrop-blur-md h-fit">
        <h3 className="text-2xl font-bold mb-6">Send Message</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
            <input type="text" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input type="email" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition" placeholder="john@example.com" />
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
          <textarea rows={5} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition" placeholder="How can we help you?"></textarea>
        </div>
        <button type="button" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition shadow-lg shadow-blue-900/20">
          Send Message
        </button>
      </form>
    </div>
  </div>
);