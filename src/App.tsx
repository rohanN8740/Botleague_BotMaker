import { useState, useEffect } from 'react';

// Form Data Interfaces
interface FormState {
  name: string;
  location: string;
  enroll: string;
}

interface Discipline {
  id: string;
  name: string;
  image: string;
  rules: string[];
  prize: string;
  desc: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  desc: string;
  details: string[];
  ageGroup: string;
}

interface PastEvent {
  id: number;
  title: string;
  date: string;
  winner: string;
  runnerUp: string;
  mvp: string;
  desc: string;
}

// Disciplines Catalog Data
const DISCIPLINES: Discipline[] = [
  {
    id: "robo_race",
    name: "Robo Race",
    image: "/assets/images/robo_race.png",
    prize: "₹1,50,000",
    desc: "Build a high-speed autonomous or wired robot capable of navigating a complex obstacle-ridden race track in the shortest time.",
    rules: [
      "Robot size must fit within 30cm x 30cm x 30cm.",
      "Max weight limit: 5kg.",
      "Track features bridges, sand pits, water pools, and speed breakers."
    ]
  },
  {
    id: "line_follower",
    name: "Line Follower",
    image: "/assets/images/line_follower.png",
    prize: "₹1,00,000",
    desc: "Design an autonomous robot equipped with light sensors to accurately follow a black line track on a white surface with curves and loops.",
    rules: [
      "Must be 100% autonomous (no wireless communication allowed).",
      "Power source must be onboard (max 12V).",
      "Must navigate grid lines and 90-degree crossings."
    ]
  },
  {
    id: "rc_racing",
    name: "RC Racing",
    image: "/assets/images/rc_racing.png",
    prize: "₹2,00,000",
    desc: "Pilot a remote-controlled off-road buggy model on a dirt track with ramps, hairpin turns, and speedways.",
    rules: [
      "RC model scale must be 1:10 or 1:16.",
      "Must use standard 2.4GHz remote controllers.",
      "Points awarded for lap completion speed and execution safety."
    ]
  },
  {
    id: "drone_racing",
    name: "FPV Drone Racing & Aeromodelling",
    image: "/assets/images/drone_racing.png",
    prize: "₹3,00,000",
    desc: "Navigate custom-built quadcopters through glowing neon checkpoints in a high-speed three-dimensional indoor race stadium.",
    rules: [
      "Drones must be under 250g in weight.",
      "First-Person View (FPV) goggles must be used by the pilots.",
      "3-minute lap challenges."
    ]
  },
  {
    id: "robo_hockey",
    name: "Robo Hockey",
    image: "/assets/images/robo_hockey.png",
    prize: "₹2,50,000",
    desc: "A fast-paced match where two teams of wheeled robotic athletes clash over a hockey puck to score goals.",
    rules: [
      "Teams of 2 robots (1 striker, 1 goalie).",
      "Wired or wireless control systems.",
      "5-minute halves."
    ]
  },
  {
    id: "robo_war",
    name: "Robo War",
    image: "/assets/images/robo_war.png",
    prize: "₹5,00,000",
    desc: "The ultimate combat event. Heavily armored steel robots clash in a bulletproof steel arena using active weapons to disable each other.",
    rules: [
      "Weight category: 15kg (featherweight) and 30kg (lightweight).",
      "Active weapons like spinning blades, hammers, and flippers allowed.",
      "Matches are 3 minutes long."
    ]
  }
];

// Categories Catalog Data
const CATEGORIES: Category[] = [
  {
    id: "mini_makers",
    name: "Mini Makers",
    icon: "M",
    ageGroup: "Ages 8 - 12",
    desc: "Where Creativity Meets Logic.",
    details: [
      "Introduction to visual block coding (Scratch/Blockly).",
      "Cardboard mechanics and basic gear systems.",
      "Building sensor-guided automated toys."
    ]
  },
  {
    id: "junior_innovators",
    name: "Junior Innovators",
    icon: "fa-regular fa-lightbulb",
    ageGroup: "Ages 13 - 16",
    desc: "Engineering & Strategy Fundamentals.",
    details: [
      "C++ Arduino programming basics.",
      "Working with servo motors and ultrasonic sensors.",
      "Introduction to structural chassis design and 3D printing."
    ]
  },
  {
    id: "young_engineers",
    name: "Young Engineers",
    icon: "fa-solid fa-user-gear",
    ageGroup: "Ages 17 - 21",
    desc: "Advanced Wireless & Autonomous Control.",
    details: [
      "Custom PCB layout designs and power distribution.",
      "Microcontroller arrays and Bluetooth/Wi-Fi remote controls.",
      "Kinematic structures (wheeled drives, robotic arms)."
    ]
  },
  {
    id: "robo_minds",
    name: "Robo Minds",
    icon: "fa-solid fa-brain",
    ageGroup: "Professional / Open Category",
    desc: "Elite Professional Sports & Robotics.",
    details: [
      "Autonomous navigation using ROS (Robot Operating System).",
      "Industrial NEMA stepper motors and high-torque hydraulics.",
      "Featherweight and lightweight combat robotics building."
    ]
  }
];

// Past Events Catalog Data
const PAST_EVENTS: PastEvent[] = [
  {
    id: 1,
    title: "Bengaluru Regionals",
    date: "05/06/26",
    winner: "Team Alpha (IIT Bombay)",
    runnerUp: "Team Delta (NIT Delhi)",
    mvp: "Rohan Sharma (Team Alpha)",
    desc: "A thrilling season opener with over 45 combat robots competing in a state-of-the-art bulletproof steel enclosure."
  },
  {
    id: 2,
    title: "Chennai Cup",
    date: "12/04/26",
    winner: "Gears of War (Anna Univ)",
    runnerUp: "Robo Slayers (VIT Chennai)",
    mvp: "Preeti Patel (Gears of War)",
    desc: "Focusing primarily on FPV drone racing maneuvers and line followers running on complicated loops with 90-degree crossings."
  },
  {
    id: 3,
    title: "Kolkata Showdown",
    date: "20/02/26",
    winner: "Metal Heads (IIT Kharagpur)",
    runnerUp: "CyberBots (Jadavpur Univ)",
    mvp: "Karan Gupta (Metal Heads)",
    desc: "Highlighted by a spectacular Robo Hockey championship game that went down to a dramatic penalty shootout."
  }
];

function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<string>('Events');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // User Authentication Modals
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [loginFields, setLoginFields] = useState({ email: '', password: '' });
  const [registerFields, setRegisterFields] = useState({ name: '', email: '', password: '', terms: false });

  // Signup Forms States (Ecosystem section)
  const [judgeForm, setJudgeForm] = useState<FormState>({ name: '', location: '', enroll: '' });
  const [volunteerForm, setVolunteerForm] = useState<FormState>({ name: '', location: '', enroll: '' });
  const [memberForm, setMemberForm] = useState<FormState>({ name: '', location: '', enroll: '' });

  // Custom detailed popups states
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedPastEvent, setSelectedPastEvent] = useState<PastEvent | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);

  // Upcoming Events registration state
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [eventToRegister, setEventToRegister] = useState<string | null>(null);
  const [eventRegName, setEventRegName] = useState<string>('');
  const [eventRegTeam, setEventRegTeam] = useState<string>('');

  // Tournament Bracket State
  const [bracketWinners, setBracketWinners] = useState({
    semi1: 'Team B',
    semi2: 'Team C',
    champion: ''
  });

  // Smooth scroll and scroll spying listener
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      const sections = [
        { id: 'events-section', name: 'Events' },
        { id: 'programs-section', name: 'Programs' },
        { id: 'community-section', name: 'Community' },
        { id: 'ranks-section', name: 'Ranks' }
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const offsetTop = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + height) {
            setActiveTab(section.name);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string, name: string) => {
    setActiveTab(name);
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop - 66; // offset header height
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent, role: string, formValues: FormState, clearForm: () => void) => {
    e.preventDefault();
    if (!formValues.name || !formValues.location || !formValues.enroll) {
      triggerToast("Please fill all form inputs!");
      return;
    }
    triggerToast(`Successfully signed up as ${role}! Welcome to BotLeague.`);
    clearForm();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginFields.email || !loginFields.password) {
      triggerToast("Please enter email and password!");
      return;
    }
    triggerToast(`Welcome back, ${loginFields.email.split('@')[0]}!`);
    setLoginFields({ email: '', password: '' });
    setIsLoginOpen(false);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerFields.name || !registerFields.email || !registerFields.password || !registerFields.terms) {
      triggerToast("Please fill all fields and accept the terms!");
      return;
    }
    triggerToast(`Registration successful! Welcome to the League, ${registerFields.name}.`);
    setRegisterFields({ name: '', email: '', password: '', terms: false });
    setIsRegisterOpen(false);
  };

  // Upcoming event registration submission
  const handleEventRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventToRegister || !eventRegName || !eventRegTeam) {
      triggerToast("Please enter your name and team name!");
      return;
    }
    setRegisteredEvents(prev => [...prev, eventToRegister]);
    triggerToast(`Successfully registered team "${eventRegTeam}" for Event in ${eventToRegister}!`);
    setEventToRegister(null);
    setEventRegName('');
    setEventRegTeam('');
  };

  const triggerToast = (message: string) => {
    const toast = document.createElement("div");
    toast.className = "fixed bottom-8 left-1/2 -translate-x-1/2 bg-brand-red text-white px-6 py-3.5 rounded-xl shadow-lg font-semibold text-sm z-50 animate-bounce";
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 200);
    }, 2500);
  };

  return (
    <div className="bg-brand-dark text-white min-h-screen relative bg-grid-pattern selection:bg-brand-red selection:text-white">
      
      {/* 1. Header (Navbar) */}
      <header className="sticky top-0 bg-brand-dark/80 backdrop-blur-md border-b border-brand-border z-40 transition-all select-none">
        <div className="max-w-7xl mx-auto px-6 h-16.5 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 cursor-pointer pl-6"
          >
            <div 
              className="brand-logo-custom" 
              style={{ '--logo-size': '25px' } as React.CSSProperties}
            >
              <span className="brand-logo-blue">B</span>
              <span className="brand-logo-gear">⚙</span>
              <span className="brand-logo-red">TLEAGUE</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            {[
              { name: 'Events', id: 'events-section' },
              { name: 'Programs', id: 'programs-section' },
              { name: 'Community', id: 'community-section' },
              { name: 'Ranks', id: 'ranks-section' }
            ].map(tab => {
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  onClick={() => scrollToSection(tab.id, tab.name)}
                  className={`text-sm tracking-wide transition-colors relative py-5 ${
                    isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.75 bg-brand-red rounded-t-full shadow-xs shadow-brand-red" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="border border-brand-border px-7.5 py-2.8 rounded-full text-xs font-bold tracking-wider hover:bg-neutral-800 transition-colors select-none cursor-pointer"
            >
              LOGIN
            </button>
            <button 
              onClick={() => setIsRegisterOpen(true)}
              className="bg-brand-red hover:bg-brand-red/90 text-white px-7.5 py-2.8 rounded-full text-xs font-bold tracking-wider transition-all shadow-md shadow-brand-red/20 active:scale-97 select-none cursor-pointer"
            >
              REGISTER NOW
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-neutral-400 hover:text-white text-xl"
          >
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-dark border-b border-brand-border px-6 py-4 flex flex-col gap-4">
            {[
              { name: 'Events', id: 'events-section' },
              { name: 'Programs', id: 'programs-section' },
              { name: 'Community', id: 'community-section' },
              { name: 'Ranks', id: 'ranks-section' }
            ].map(tab => (
              <button
                key={tab.name}
                onClick={() => {
                  scrollToSection(tab.id, tab.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left text-sm py-2 ${activeTab === tab.name ? 'text-brand-red font-semibold' : 'text-neutral-400'}`}
              >
                {tab.name}
              </button>
            ))}
            <div className="h-[1px] bg-brand-border my-2" />
            <div className="flex gap-4">
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsLoginOpen(true);
                }}
                className="flex-1 border border-brand-border py-3 rounded-full text-xs font-bold tracking-wider text-center hover:bg-neutral-800 transition-colors"
              >
                LOGIN
              </button>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsRegisterOpen(true);
                }}
                className="flex-1 bg-brand-red py-3 rounded-full text-xs font-bold tracking-wider text-center transition-colors"
              >
                REGISTER NOW
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section - Updated overlay transparency, font placements, live pill alignment */}
      <section className="relative min-h-[560px] md:min-h-[640px] flex items-center overflow-hidden">
        {/* Background image & gradient overlay - made much more visible */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/images/hero_bg.png" 
            alt="Robotics Arena" 
            className="w-full h-full object-cover brightness-[0.72] contrast-[1.05]"
          />
          {/* Subtle overlay gradients that do not block the background image */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/40" />
          <div className="absolute inset-0 bg-black/35" />
        </div>

        {/* Content Container - Exact placements & text spacings */}
        <div className="max-w-7xl mx-auto px-6 w-full z-10 py-16 flex flex-col gap-5.5 select-text">
          {/* Live Status Pill matching screen layout details */}
          <div className="flex items-center gap-2.5 bg-black/50 border border-white/10 px-3.5 py-1.8 rounded-full w-fit text-[11px] font-semibold tracking-wide">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            <span className="text-neutral-300">LIVE : Episode 14 - Bengaluru Regionals</span>
            <span className="text-neutral-600">|</span>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="text-brand-red hover:underline font-extrabold cursor-pointer select-none"
            >
              WATCH LIVE
            </button>
          </div>

          {/* Hero text headers - Exact font sizes, weights, heights */}
          <h1 className="text-4xl sm:text-6xl md:text-7.5xl font-black font-['Exo_2'] uppercase leading-[1.02] tracking-tight max-w-4xl text-white">
            India's Ultimate <br/>
            Robotics Arena
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-medium max-w-xl tracking-wide leading-relaxed">
            Build.Compete.Rank. The National Ecosystem for Robotics Arena
          </p>

          {/* CTA Buttons - fully rounded pills */}
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => setIsRegisterOpen(true)}
              className="bg-brand-red hover:bg-brand-red/90 text-white px-7.5 py-2.8 rounded-full text-xs font-bold tracking-wider transition-all select-none cursor-pointer"
            >
              CREATE ACCOUNT
            </button>
            <button 
              onClick={() => scrollToSection('events-section', 'Events')}
              className="border border-white/20 hover:border-white/40 text-white px-7.5 py-2.8 rounded-full text-xs font-bold tracking-wider transition-all hover:bg-white/5 select-none cursor-pointer"
            >
              EXPLORE EVENTS
            </button>
          </div>
        </div>
      </section>

      {/* 3. Competitions & Events Section */}
      <section id="events-section" className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase mb-12 select-none tracking-tight">
          Competitions & Events
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: LIVE NOW & Bracket simulator */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold font-['Exo_2'] uppercase tracking-wider text-brand-red select-none">
              Live Now
            </h3>
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-sm flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-lg font-bold font-['Exo_2'] text-white">Bengaluru Regionals</h4>
                <span className="bg-brand-red/10 text-brand-red text-3xs font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-brand-red/20 animate-pulse select-none">
                  Ongoing
                </span>
              </div>
              <p className="text-3xs text-neutral-400 mb-6">Click teams to progress them through the bracket</p>

              {/* Tournament bracket illustration in CSS */}
              <div className="flex justify-between items-center flex-grow py-4 select-none relative h-56">
                
                {/* SVG Connecting lines in the background */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Team A to Semi 1 line */}
                  <path 
                    d="M 28 10 H 32 V 22.5 H 36" 
                    fill="none" 
                    stroke={bracketWinners.semi1 === 'Team A' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  {/* Team B to Semi 1 line */}
                  <path 
                    d="M 28 35 H 32 V 22.5 H 36" 
                    fill="none" 
                    stroke={bracketWinners.semi1 === 'Team B' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  {/* Team C to Semi 2 line */}
                  <path 
                    d="M 28 65 H 32 V 77.5 H 36" 
                    fill="none" 
                    stroke={bracketWinners.semi2 === 'Team C' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  {/* Team D to Semi 2 line */}
                  <path 
                    d="M 28 90 H 32 V 77.5 H 36" 
                    fill="none" 
                    stroke={bracketWinners.semi2 === 'Team D' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  
                  {/* Semi 1 to Champion line */}
                  <path 
                    d="M 64 22.5 H 68 V 50 H 72" 
                    fill="none" 
                    stroke={bracketWinners.semi1 !== '' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  {/* Semi 2 to Champion line */}
                  <path 
                    d="M 64 77.5 H 68 V 50 H 72" 
                    fill="none" 
                    stroke={bracketWinners.semi2 !== '' ? '#ff3b30' : '#22222a'} 
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                </svg>

                {/* Left column (Round 1) */}
                <div className="absolute left-[0%] top-0 bottom-0 w-[28%] flex flex-col justify-between z-10">
                  <button 
                    onClick={() => {
                      setBracketWinners(prev => ({ ...prev, semi1: 'Team A', champion: prev.champion === prev.semi1 ? 'Team A' : prev.champion }));
                    }}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate transition-all duration-300 border ${
                      bracketWinners.semi1 === 'Team A' 
                        ? 'bg-brand-red/10 border-brand-red text-brand-red' 
                        : 'bg-neutral-900/90 border-brand-border text-neutral-400 hover:border-neutral-500'
                    }`}
                  >
                    Team A
                  </button>
                  <button 
                    onClick={() => {
                      setBracketWinners(prev => ({ ...prev, semi1: 'Team B', champion: prev.champion === prev.semi1 ? 'Team B' : prev.champion }));
                    }}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate transition-all duration-300 border ${
                      bracketWinners.semi1 === 'Team B' 
                        ? 'bg-brand-red/10 border-brand-red text-brand-red' 
                        : 'bg-neutral-900/90 border-brand-border text-neutral-400 hover:border-neutral-500'
                    }`}
                  >
                    Team B
                  </button>
                  <button 
                    onClick={() => {
                      setBracketWinners(prev => ({ ...prev, semi2: 'Team C', champion: prev.champion === prev.semi2 ? 'Team C' : prev.champion }));
                    }}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate transition-all duration-300 border ${
                      bracketWinners.semi2 === 'Team C' 
                        ? 'bg-brand-red/10 border-brand-red text-brand-red' 
                        : 'bg-neutral-900/90 border-brand-border text-neutral-400 hover:border-neutral-500'
                    }`}
                  >
                    Team C
                  </button>
                  <button 
                    onClick={() => {
                      setBracketWinners(prev => ({ ...prev, semi2: 'Team D', champion: prev.champion === prev.semi2 ? 'Team D' : prev.champion }));
                    }}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate transition-all duration-300 border ${
                      bracketWinners.semi2 === 'Team D' 
                        ? 'bg-brand-red/10 border-brand-red text-brand-red' 
                        : 'bg-neutral-900/90 border-brand-border text-neutral-400 hover:border-neutral-500'
                    }`}
                  >
                    Team D
                  </button>
                </div>

                {/* Middle column (Semi Winners) */}
                <div className="absolute left-[36%] top-0 bottom-0 w-[28%] flex flex-col justify-around z-10">
                  <button 
                    onClick={() => {
                      if (bracketWinners.semi1) {
                        setBracketWinners(prev => ({ ...prev, champion: prev.semi1 }));
                        triggerToast(`Championship finalist selected: ${bracketWinners.semi1}!`);
                      }
                    }}
                    disabled={!bracketWinners.semi1}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate border transition-colors ${
                      bracketWinners.champion === bracketWinners.semi1 && bracketWinners.semi1
                        ? 'bg-brand-red/10 border-brand-red text-brand-red'
                        : 'bg-neutral-900/90 border-brand-border text-neutral-300 hover:border-neutral-500 disabled:opacity-40'
                    }`}
                  >
                    {bracketWinners.semi1 || 'Semi 1 Winner'}
                  </button>
                  <button 
                    onClick={() => {
                      if (bracketWinners.semi2) {
                        setBracketWinners(prev => ({ ...prev, champion: prev.semi2 }));
                        triggerToast(`Championship finalist selected: ${bracketWinners.semi2}!`);
                      }
                    }}
                    disabled={!bracketWinners.semi2}
                    className={`rounded-lg py-1 px-1.5 text-center text-[10px] font-semibold truncate border transition-colors ${
                      bracketWinners.champion === bracketWinners.semi2 && bracketWinners.semi2
                        ? 'bg-brand-red/10 border-brand-red text-brand-red'
                        : 'bg-neutral-900/90 border-brand-border text-neutral-300 hover:border-neutral-500 disabled:opacity-40'
                    }`}
                  >
                    {bracketWinners.semi2 || 'Semi 2 Winner'}
                  </button>
                </div>

                {/* Right column (Champion) */}
                <div className="absolute left-[72%] top-0 bottom-0 w-[28%] flex flex-col justify-center z-10">
                  <div 
                    onClick={() => {
                      if (bracketWinners.champion) {
                        triggerToast(`👑 Congratulations to ${bracketWinners.champion} - The Bengaluru Regionals Champion!`);
                      } else {
                        triggerToast("Select finalists to crown a champion!");
                      }
                    }}
                    className={`rounded-lg py-3 px-1 text-center text-[10px] font-black uppercase cursor-pointer transition-all duration-300 border ${
                      bracketWinners.champion 
                        ? 'bg-brand-red/20 border-brand-red text-brand-red shadow-lg shadow-brand-red/20 scale-103' 
                        : 'bg-neutral-900/60 border-brand-border text-neutral-500'
                    }`}
                  >
                    {bracketWinners.champion || 'Champion'}
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Card 2: UPCOMING */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold font-['Exo_2'] uppercase tracking-wider text-white select-none">
              Upcoming
            </h3>
            <div className="flex flex-col gap-4 flex-grow">
              {/* Event 1 */}
              <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-sm flex flex-col gap-5">
                <div>
                  <h4 className="text-lg font-bold font-['Exo_2'] text-white">Event in Mumbai</h4>
                  <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Date</span>
                      <span className="font-bold text-neutral-300">11/11/25</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Location</span>
                      <span className="font-bold text-neutral-300">BKC</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Category</span>
                      <span className="font-bold text-neutral-300">Lorem</span>
                    </div>
                  </div>
                </div>
                {registeredEvents.includes('Mumbai') ? (
                  <button 
                    onClick={() => {
                      setRegisteredEvents(prev => prev.filter(e => e !== 'Mumbai'));
                      triggerToast("Cancelled registration for Mumbai Regionals.");
                    }}
                    className="w-full bg-neutral-800 border border-brand-red/30 text-brand-red font-semibold py-2.8 rounded-full text-xs tracking-wider transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-check mr-1.5" /> REGISTERED
                  </button>
                ) : (
                  <button 
                    onClick={() => setEventToRegister('Mumbai')}
                    className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-semibold py-2.8 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none cursor-pointer"
                  >
                    REGISTER
                  </button>
                )}
              </div>

              {/* Event 2 */}
              <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-sm flex flex-col gap-5">
                <div>
                  <h4 className="text-lg font-bold font-['Exo_2'] text-white">Event in Delhi</h4>
                  <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Date</span>
                      <span className="font-bold text-neutral-300">11/11/25</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Location</span>
                      <span className="font-bold text-neutral-300">BKC</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-3xs uppercase tracking-wider font-semibold">Category</span>
                      <span className="font-bold text-neutral-300">Lorem</span>
                    </div>
                  </div>
                </div>
                {registeredEvents.includes('Delhi') ? (
                  <button 
                    onClick={() => {
                      setRegisteredEvents(prev => prev.filter(e => e !== 'Delhi'));
                      triggerToast("Cancelled registration for Delhi Regionals.");
                    }}
                    className="w-full bg-neutral-800 border border-brand-red/30 text-brand-red font-semibold py-2.8 rounded-full text-xs tracking-wider transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-check mr-1.5" /> REGISTERED
                  </button>
                ) : (
                  <button 
                    onClick={() => setEventToRegister('Delhi')}
                    className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-semibold py-2.8 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none cursor-pointer"
                  >
                    REGISTER
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: PAST RESULTS */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold font-['Exo_2'] uppercase tracking-wider text-white select-none">
              Past Results
            </h3>
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-sm flex flex-col justify-between flex-grow">
              <div className="flex flex-col divide-y divide-brand-border/60">
                {PAST_EVENTS.map(event => (
                  <div key={event.id} className="py-4.5 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <h4 
                      onClick={() => setSelectedPastEvent(event)}
                      className="text-md font-bold font-['Exo_2'] text-white hover:text-brand-red transition-colors cursor-pointer"
                    >
                      {event.title}
                    </h4>
                    <span className="text-xs text-neutral-400">Date: {event.date} - Click to see results</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. User Journey */}
      <section className="py-20 bg-black/40 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 select-text">
          <div className="text-center mb-16 flex flex-col gap-2.5 select-none">
            <span className="text-xs font-bold text-brand-red tracking-widest uppercase">User Journey</span>
            <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase text-white tracking-tight">
              Your Path To The League
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto font-medium leading-relaxed">
              Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
            </p>
          </div>

          {/* Steps Timeline bar */}
          <div className="relative flex flex-col md:flex-row justify-between items-center gap-12 md:gap-4 max-w-[1000px] mx-auto select-none py-6">
            
            {/* Timeline horizontal background connector line */}
            <div className="absolute top-[38px] left-[10%] right-[10%] h-[3px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.4)] hidden md:block z-0" />
            
            {/* Step 1 */}
            <div 
              onClick={() => triggerToast("Step 1: Construct your squad and prepare your hardware.")}
              className="flex flex-col items-center gap-4 text-center z-10 w-44 cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full border-3 border-blue-600 bg-brand-dark flex items-center justify-center text-white text-2xl shadow-[0_0_15px_rgba(37,99,235,0.3)] group-hover:scale-105 group-hover:border-brand-red transition-all duration-300">
                <i className="fa-solid fa-screwdriver-wrench text-blue-400 group-hover:text-brand-red transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xs font-extrabold text-brand-red uppercase tracking-wider">Step 1</span>
                <h4 className="text-xs font-black text-white uppercase tracking-wide group-hover:text-brand-red transition-colors">Build Your Team</h4>
              </div>
            </div>

            {/* Step 2 */}
            <div 
              onClick={() => triggerToast("Step 2: Enter regional qualifiers hosted across Indian cities.")}
              className="flex flex-col items-center gap-4 text-center z-10 w-44 cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full border-3 border-blue-600 bg-brand-dark flex items-center justify-center text-white text-2xl shadow-[0_0_15px_rgba(37,99,235,0.3)] group-hover:scale-105 group-hover:border-brand-red transition-all duration-300">
                <i className="fa-solid fa-gopuram text-blue-400 group-hover:text-brand-red transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xs font-extrabold text-brand-red uppercase tracking-wider">Step 2</span>
                <h4 className="text-xs font-black text-white uppercase tracking-wide group-hover:text-brand-red transition-colors">Compete Across India</h4>
              </div>
            </div>

            {/* Step 3 */}
            <div 
              onClick={() => triggerToast("Step 3: Gain points to scale the national rankings grid.")}
              className="flex flex-col items-center gap-4 text-center z-10 w-44 cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full border-3 border-blue-600 bg-brand-dark flex items-center justify-center text-white text-2xl shadow-[0_0_15px_rgba(37,99,235,0.3)] group-hover:scale-105 group-hover:border-brand-red transition-all duration-300">
                <i className="fa-solid fa-ranking-star text-blue-400 group-hover:text-brand-red transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xs font-extrabold text-brand-red uppercase tracking-wider">Step 3</span>
                <h4 className="text-xs font-black text-white uppercase tracking-wide group-hover:text-brand-red transition-colors">Earn Ranking & Value</h4>
              </div>
            </div>

            {/* Step 4 */}
            <div 
              onClick={() => triggerToast("Step 4: Reach the finals to join the official BotLeague championship.")}
              className="flex flex-col items-center gap-4 text-center z-10 w-44 cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full border-3 border-blue-600 bg-brand-dark flex items-center justify-center text-white text-2xl shadow-[0_0_15px_rgba(37,99,235,0.3)] group-hover:scale-105 group-hover:border-brand-red transition-all duration-300">
                <i className="fa-solid fa-users text-blue-400 group-hover:text-brand-red transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xs font-extrabold text-brand-red uppercase tracking-wider">Step 4</span>
                <h4 className="text-xs font-black text-white uppercase tracking-wide group-hover:text-brand-red transition-colors">Join The League</h4>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. What is BotLeague? */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left info column */}
          <div className="flex flex-col gap-10 select-text">
            <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase text-white select-none tracking-tight">
              What Is BotLeague?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Feature 1 */}
              <div className="flex gap-4">
                <span className="text-2xl font-black text-brand-red font-['Exo_2'] mt-1 leading-none">1.</span>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">Structured Events</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "From one-off events to a year-round competitive season."
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4">
                <span className="text-2xl font-black text-brand-red font-['Exo_2'] mt-1 leading-none">2.</span>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">Digital Identity</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Your professional robotics legacy, tracked and verified."
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4">
                <span className="text-2xl font-black text-brand-red font-['Exo_2'] mt-1 leading-none">3.</span>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">National Ranking</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Benchmark your skills against the best engineers in India."
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex gap-4">
                <span className="text-2xl font-black text-brand-red font-['Exo_2'] mt-1 leading-none">4.</span>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">Career Pathway</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Turning arena victories into real-world industry opportunities."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right SVG Illustration column */}
          <div className="flex justify-center select-none">
            <svg 
              className="w-full max-w-[400px] aspect-square text-neutral-400"
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="16" stroke="currentColor" strokeWidth="1.5" />
              <path d="M96 92H104V108H96V92Z" fill="currentColor" opacity="0.15" />
              <path d="M100 85V90M100 110V115M85 100H90M110 100H115" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Outer nodes */}
              <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="1" />
              <path d="M42 45H58" stroke="currentColor" strokeWidth="1" />
              <path d="M42 50H58" stroke="currentColor" strokeWidth="1" />
              <path d="M42 55H50" stroke="currentColor" strokeWidth="1" />

              <circle cx="150" cy="50" r="10" stroke="currentColor" strokeWidth="1" />
              <path d="M145 50L148 53L155 46" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

              <circle cx="50" cy="150" r="10" stroke="currentColor" strokeWidth="1" />
              <rect x="46" y="146" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1" />
              <path d="M43 154H57" stroke="currentColor" strokeWidth="1" />

              <circle cx="150" cy="150" r="10" stroke="currentColor" strokeWidth="1" />
              <path d="M150 144V156M144 150H156" stroke="currentColor" strokeWidth="1" />

              {/* Linking wires */}
              <path d="M60 60L85 85" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M140 60L115 85" stroke="currentColor" strokeWidth="1" />
              <path d="M60 140L85 115" stroke="currentColor" strokeWidth="1" />
              <path d="M140 140L115 115" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>

        </div>
      </section>

      {/* 6. Categories Section */}
      <section id="programs-section" className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase mb-12 select-none tracking-tight">
          Categories & Programs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map(cat => (
            <div 
              key={cat.id}
              className="bg-brand-card border border-brand-border rounded-2xl p-6.5 shadow-sm flex flex-col gap-6 group hover:border-brand-red/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full border-2 border-brand-red text-brand-red flex items-center justify-center text-2xl font-black font-['Exo_2'] select-none">
                {cat.icon.length > 2 ? <i className={cat.icon} /> : cat.icon}
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-lg font-bold font-['Exo_2'] text-white uppercase group-hover:text-brand-red transition-colors">
                  {cat.name}
                </h4>
                <p className="text-xs text-neutral-400 leading-normal">
                  {cat.desc}
                </p>
              </div>
              <button 
                onClick={() => setSelectedCategory(cat)}
                className="text-xs font-bold text-brand-red flex items-center gap-1 hover:underline mt-auto select-none cursor-pointer"
              >
                LEARN MORE <i className="fa-solid fa-arrow-right text-[10px] ml-0.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Competition Disciplines Section */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <div className="mb-12 flex flex-col gap-2.5 select-none">
          <span className="text-xs font-bold text-brand-red tracking-widest uppercase">Sports</span>
          <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase text-white tracking-tight">
            Competition Disciplines
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISCIPLINES.map(disc => (
            <div 
              key={disc.id}
              onClick={() => setSelectedDiscipline(disc)}
              className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xs group hover:border-brand-red/40 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="h-44 bg-neutral-900 overflow-hidden relative">
                <img 
                  src={disc.image} 
                  alt={disc.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 text-center bg-black/40">
                <h4 className="text-md font-bold font-['Exo_2'] text-white group-hover:text-brand-red transition-colors">{disc.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Why Register & Leaderboard Section */}
      <section id="ranks-section" className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Advantages */}
          <div className="flex flex-col gap-10 select-text">
            <div className="flex flex-col gap-2.5 select-none">
              <span className="text-xs font-bold text-brand-red tracking-widest uppercase">Why Register ?</span>
              <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase text-white tracking-tight">
                The League Advantage
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              {/* Benefit 1 */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center text-xl shrink-0 select-none">
                  <i className="fa-solid fa-medal" />
                </div>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">National Recognition</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Benchmark your skills on India's official robotics leaderboard."
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center text-xl shrink-0 select-none">
                  <i className="fa-solid fa-gavel" />
                </div>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">Fair Judging</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Compete with confidence under standardized, expert-led evaluation."
                  </p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center text-xl shrink-0 select-none">
                  <i className="fa-solid fa-briefcase" />
                </div>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">Career Ops</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Bridge the gap between arena victories and top-tier tech placements."
                  </p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center text-xl shrink-0 select-none">
                  <i className="fa-solid fa-bolt" />
                </div>
                <div>
                  <h4 className="text-md font-bold font-['Exo_2'] text-white uppercase mb-1">High-Energy Eco</h4>
                  <p className="text-xs text-neutral-400 leading-normal">
                    "Join a nationwide community of elite innovators and robotics athletes."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Leaderboard Screen */}
          <div className="flex justify-center select-none">
            <div className="bg-brand-card border border-brand-border rounded-2xl w-full max-w-[340px] overflow-hidden relative shadow-lg">
              
              {/* Leaderboard background image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src="/assets/images/circuit_bg.png" 
                  alt="Leaderboard Circuit" 
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-card/20 via-brand-card/90 to-brand-card" />
              </div>

              {/* Content wrapper */}
              <div className="relative z-10 p-6 flex flex-col gap-5">
                <h3 className="text-center font-black tracking-widest text-lg text-white font-['Exo_2'] uppercase border-b border-brand-border pb-3">
                  LEADERBOARD
                </h3>

                {/* Rank #1 profile */}
                <div 
                  onClick={() => triggerToast("Champion Profile: Player #01 - Score: 508,754")}
                  className="flex flex-col items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-4.5 text-center cursor-pointer hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden mb-2 relative">
                    <div className="w-full h-full bg-slate-700 flex items-center justify-center text-white font-bold text-lg">
                      P1
                    </div>
                    {/* Crown badge */}
                    <div className="absolute -top-1 right-0 text-amber-400 text-3xs">
                      <i className="fa-solid fa-crown" />
                    </div>
                  </div>
                  <span className="text-3xs font-extrabold text-amber-400 uppercase tracking-widest">#01 - Player Name</span>
                  <span className="text-2xl font-black font-['Exo_2'] text-white">508,754</span>
                </div>

                {/* Rank list */}
                <div className="flex flex-col gap-2">
                  {[
                    { rank: '02', name: 'Rohan Sharma', score: '22,000' },
                    { rank: '03', name: 'Preeti Patel', score: '20,030' },
                    { rank: '04', name: 'Karan Gupta', score: '19,500' },
                    { rank: '05', name: 'Amit Verma', score: '15,060' },
                    { rank: '06', name: 'Neelam Sen', score: '13,865' },
                    { rank: '07', name: 'Vikram Roy', score: '10,954' },
                    { rank: '08', name: 'Sanjay Dutt', score: '9,057' }
                  ].map((player, idx) => (
                    <div 
                      key={idx}
                      onClick={() => triggerToast(`Player #${player.rank} ${player.name} - Score: ${player.score}`)}
                      className="flex items-center justify-between bg-white/3 border border-white/5 rounded-lg px-3.5 py-2.2 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-neutral-500 font-bold w-4 text-center">{player.rank}</span>
                        <div className="w-5.5 h-5.5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-white">
                          <i className="fa-regular fa-user" />
                        </div>
                        <span className="text-neutral-300 font-medium text-2xs">{player.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-white text-2xs">{player.score}</span>
                        <i className="fa-solid fa-shield-halved text-blue-500 text-3xs" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 9. Join the Ecosystem (Signup Forms) */}
      <section id="community-section" className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border">
        <div className="text-center mb-16 select-none">
          <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase text-white tracking-tight">
            Join The Ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: BECOME A JUDGE */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6.5 flex flex-col min-h-[350px]">
            <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase tracking-wide mb-6 text-center select-none border-b border-brand-border/60 pb-3">
              Become A Judge
            </h3>
            <form 
              onSubmit={(e) => handleSignUpSubmit(e, 'Judge', judgeForm, () => setJudgeForm({ name: '', location: '', enroll: '' }))}
              className="flex flex-col gap-4 flex-grow"
            >
              <input
                type="text"
                placeholder="Name"
                value={judgeForm.name}
                onChange={(e) => setJudgeForm({ ...judgeForm, name: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={judgeForm.location}
                onChange={(e) => setJudgeForm({ ...judgeForm, location: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Enroll / Specialization"
                value={judgeForm.enroll}
                onChange={(e) => setJudgeForm({ ...judgeForm, enroll: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <button
                type="submit"
                className="w-[90%] mx-auto bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3.2 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none mt-6 shadow-xs cursor-pointer"
              >
                SIGN UP
              </button>
            </form>
          </div>

          {/* Card 2: VOLUNTEER */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6.5 flex flex-col min-h-[350px]">
            <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase tracking-wide mb-6 text-center select-none border-b border-brand-border/60 pb-3">
              Volunteer
            </h3>
            <form 
              onSubmit={(e) => handleSignUpSubmit(e, 'Volunteer', volunteerForm, () => setVolunteerForm({ name: '', location: '', enroll: '' }))}
              className="flex flex-col gap-4 flex-grow"
            >
              <input
                type="text"
                placeholder="Name"
                value={volunteerForm.name}
                onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={volunteerForm.location}
                onChange={(e) => setVolunteerForm({ ...volunteerForm, location: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Enroll / Affiliation"
                value={volunteerForm.enroll}
                onChange={(e) => setVolunteerForm({ ...volunteerForm, enroll: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <button
                type="submit"
                className="w-[90%] mx-auto bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3.2 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none mt-6 shadow-xs cursor-pointer"
              >
                SIGN UP
              </button>
            </form>
          </div>

          {/* Card 3: COMMUNITY MEMBER */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6.5 flex flex-col min-h-[350px]">
            <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase tracking-wide mb-6 text-center select-none border-b border-brand-border/60 pb-3">
              Community Member
            </h3>
            <form 
              onSubmit={(e) => handleSignUpSubmit(e, 'Community Member', memberForm, () => setMemberForm({ name: '', location: '', enroll: '' }))}
              className="flex flex-col gap-4 flex-grow"
            >
              <input
                type="text"
                placeholder="Name"
                value={memberForm.name}
                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={memberForm.location}
                onChange={(e) => setMemberForm({ ...memberForm, location: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Enroll / Designation"
                value={memberForm.enroll}
                onChange={(e) => setMemberForm({ ...memberForm, enroll: e.target.value })}
                className="w-full bg-neutral-900/60 border border-brand-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red outline-hidden transition-colors"
                required
              />
              <button
                type="submit"
                className="w-[90%] mx-auto bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3.2 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none mt-6 shadow-xs cursor-pointer"
              >
                SIGN UP
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* 10. Sponsors Section */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-b border-brand-border select-none">
        <h2 className="text-3xl md:text-4.5xl font-black font-['Exo_2'] uppercase mb-12 text-center tracking-tight">
          Sponsors
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 items-center justify-items-center">
          {/* Sponsor 1: NIT Delhi */}
          <div 
            onClick={() => triggerToast("NIT Delhi - Official Academic Partner")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex items-center justify-center gap-3.5 hover:border-white/20 transition-all cursor-pointer"
          >
            <i className="fa-solid fa-graduation-cap text-2xl text-neutral-400" />
            <span className="font-extrabold text-sm text-neutral-300 font-['Exo_2'] tracking-wider">NIT DELHI</span>
          </div>

          {/* Sponsor 2: Indian Bit */}
          <div 
            onClick={() => triggerToast("Indian Bit - Official Robotics Sponsor")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex items-center justify-center gap-3.5 hover:border-white/20 transition-all cursor-pointer"
          >
            <i className="fa-solid fa-robot text-2xl text-neutral-400" />
            <span className="font-extrabold text-sm text-neutral-300 font-['Exo_2'] tracking-wider">INDIAN BIT</span>
          </div>

          {/* Sponsor 3: NIT Silchar */}
          <div 
            onClick={() => triggerToast("NIT Silchar - Official Innovation Partner")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex items-center justify-center gap-3.5 hover:border-white/20 transition-all cursor-pointer"
          >
            <i className="fa-solid fa-university text-2xl text-neutral-400" />
            <span className="font-extrabold text-sm text-neutral-300 font-['Exo_2'] tracking-wider">NIT SILCHAR</span>
          </div>

          {/* Sponsor 4: Delhivery */}
          <div 
            onClick={() => triggerToast("Delhivery Robotics - Official Logistics Partner")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 hover:border-white/20 transition-all text-center cursor-pointer"
          >
            <span className="font-extrabold text-xs text-neutral-300 font-['Exo_2'] tracking-wider flex items-center gap-1">
              DELHIVERY <i className="fa-solid fa-truck text-neutral-400 text-xs" />
            </span>
            <span className="text-3xs text-neutral-500 font-bold uppercase tracking-widest">Robo Company</span>
          </div>

          {/* Sponsor 5: IIT Bombay */}
          <div 
            onClick={() => triggerToast("IIT Bombay - Official Technical Co-Sponsor")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex items-center justify-center gap-3.5 hover:border-white/20 transition-all cursor-pointer"
          >
            <i className="fa-solid fa-atom text-2xl text-neutral-400" />
            <span className="font-extrabold text-sm text-neutral-300 font-['Exo_2'] tracking-wider">IIT BOMBAY</span>
          </div>

          {/* Sponsor 6: General Robotics */}
          <div 
            onClick={() => triggerToast("General Robotics - Official Industry Sponsor")}
            className="w-full max-w-[280px] bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 hover:border-white/20 transition-all text-center cursor-pointer"
          >
            <span className="font-extrabold text-xs text-neutral-300 font-['Exo_2'] tracking-wider flex items-center gap-1">
              GENERAL ROBOTICS <i className="fa-solid fa-microchip text-neutral-400 text-xs" />
            </span>
            <span className="text-3xs text-neutral-500 font-bold uppercase tracking-widest">Robo Company</span>
          </div>
        </div>
      </section>

      {/* 11. Footer Section */}
      <footer className="bg-brand-dark pt-16 pb-12 max-w-7xl mx-auto px-6 select-text">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Quick Links Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-brand-border pb-2.5">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-neutral-500 font-semibold select-none">
              <a href="#events" onClick={(e) => { e.preventDefault(); scrollToSection('events-section', 'Events'); }} className="hover:text-white transition-colors">The Arena</a>
              <a href="#ecosystem" onClick={(e) => { e.preventDefault(); scrollToSection('community-section', 'Community'); }} className="hover:text-white transition-colors">Join the Team</a>
              <a href="#episodes" onClick={(e) => { e.preventDefault(); setIsVideoOpen(true); }} className="hover:text-white transition-colors">Episodes</a>
              <a href="#sponsorships" onClick={(e) => { e.preventDefault(); triggerToast("Sponsorship query form opening soon!"); }} className="hover:text-white transition-colors">Sponsorships</a>
              <a href="#rankings" onClick={(e) => { e.preventDefault(); scrollToSection('ranks-section', 'Ranks'); }} className="hover:text-white transition-colors">National Rankings</a>
              <a href="#help" onClick={(e) => { e.preventDefault(); triggerToast("Redirecting to help documentation..."); }} className="hover:text-white transition-colors">Help Center</a>
              <a href="#programs" onClick={(e) => { e.preventDefault(); scrollToSection('programs-section', 'Programs'); }} className="hover:text-white transition-colors">Programs</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); triggerToast("Email support: support@botleague.in"); }} className="hover:text-white transition-colors">Contact Us</a>
              <a href="#rulebooks" onClick={(e) => { e.preventDefault(); triggerToast("Downloading rulebook directory..."); }} className="hover:text-white transition-colors">Rulebooks</a>
              <a href="#legal" onClick={(e) => { e.preventDefault(); triggerToast("Opening Terms & Conditions privacy page..."); }} className="hover:text-white transition-colors">Legal</a>
            </div>
          </div>

          {/* Spacer / Brand Info Column 2 */}
          <div className="flex flex-col gap-5 justify-center md:items-center text-center items-center">
            <div 
              className="brand-logo-custom" 
              style={{ '--logo-size': '34px' } as React.CSSProperties}
            >
              <span className="brand-logo-blue">B</span>
              <span className="brand-logo-gear">⚙</span>
              <span className="brand-logo-red">TLEAGUE</span>
            </div>
            <p className="text-3xs text-neutral-500 max-w-[200px] leading-normal font-semibold">
              India's Official Robotics Arena Ecosystem. © 2026 BotLeague.
            </p>
          </div>

          {/* Social Media Column 3 */}
          <div className="flex flex-col gap-4 md:items-end">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-brand-border pb-2.5 w-full md:text-right">
              Social Media
            </h4>
            <div className="flex gap-4 text-neutral-400 text-lg py-2 select-none">
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors" title="YouTube">
                <i className="fa-brands fa-youtube" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors" title="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors" title="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors" title="Twitter">
                <i className="fa-brands fa-x-twitter" />
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* LOGIN MODAL */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setIsLoginOpen(false)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[400px] relative z-10 p-6.5 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase">Login</h3>
              <button onClick={() => setIsLoginOpen(false)} className="text-neutral-400 hover:text-white">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Email Address"
                value={loginFields.email}
                onChange={(e) => setLoginFields({ ...loginFields, email: e.target.value })}
                className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red outline-hidden"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={loginFields.password}
                onChange={(e) => setLoginFields({ ...loginFields, password: e.target.value })}
                className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red outline-hidden"
                required
              />
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none cursor-pointer"
              >
                LOGIN
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setIsRegisterOpen(false)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[420px] relative z-10 p-6.5 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase">Create Account</h3>
              <button onClick={() => setIsRegisterOpen(false)} className="text-neutral-400 hover:text-white">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={registerFields.name}
                onChange={(e) => setRegisterFields({ ...registerFields, name: e.target.value })}
                className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red outline-hidden"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={registerFields.email}
                onChange={(e) => setRegisterFields({ ...registerFields, email: e.target.value })}
                className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red outline-hidden"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={registerFields.password}
                onChange={(e) => setRegisterFields({ ...registerFields, password: e.target.value })}
                className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red outline-hidden"
                required
              />
              <label className="flex items-start gap-2.5 text-xs text-neutral-400 select-none cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={registerFields.terms}
                  onChange={(e) => setRegisterFields({ ...registerFields, terms: e.target.checked })}
                  className="mt-0.5"
                  required
                />
                <span>I agree to the BotLeague Terms of Competition and Privacy Policy.</span>
              </label>
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3 rounded-full text-xs tracking-wider transition-colors active:scale-97 select-none cursor-pointer"
              >
                REGISTER
              </button>
            </form>
          </div>
        </div>
      )}

      {/* UPCOMING EVENT REGISTRATION MODAL */}
      {eventToRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setEventToRegister(null)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[400px] relative z-10 p-6.5 shadow-xl">
            <div className="flex justify-between items-center mb-4.5 border-b border-brand-border pb-3">
              <h3 className="text-md font-bold font-['Exo_2'] text-white uppercase">Register: Event in {eventToRegister}</h3>
              <button onClick={() => setEventToRegister(null)} className="text-neutral-400 hover:text-white">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            <form onSubmit={handleEventRegSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-3xs uppercase text-neutral-500 font-bold mb-1.5">Leader Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={eventRegName}
                  onChange={(e) => setEventRegName(e.target.value)}
                  className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-brand-red outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-3xs uppercase text-neutral-500 font-bold mb-1.5">Team Name</label>
                <input
                  type="text"
                  placeholder="Enter team name"
                  value={eventRegTeam}
                  onChange={(e) => setEventRegTeam(e.target.value)}
                  className="w-full bg-neutral-900 border border-brand-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-brand-red outline-hidden"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3 rounded-full text-sm select-none mt-2 cursor-pointer"
              >
                SUBMIT REGISTRATION
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DISCIPLINE DETAIL MODAL */}
      {selectedDiscipline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setSelectedDiscipline(null)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[500px] relative z-10 overflow-hidden shadow-xl flex flex-col">
            <div className="h-44 relative bg-neutral-950 flex items-center justify-center">
              <img src={selectedDiscipline.image} alt={selectedDiscipline.name} className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent" />
              <button 
                onClick={() => setSelectedDiscipline(null)} 
                className="absolute top-4.5 right-4.5 w-8 h-8 rounded-full bg-brand-dark/80 text-white flex items-center justify-center hover:bg-neutral-800 transition-colors"
              >
                <i className="fa-solid fa-xmark text-sm" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="flex justify-between items-end border-b border-brand-border pb-3.5">
                <h3 className="text-xl font-bold font-['Exo_2'] text-white">{selectedDiscipline.name}</h3>
                <span className="text-brand-red font-black text-sm uppercase">Prize: {selectedDiscipline.prize}</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                {selectedDiscipline.desc}
              </p>
              <div>
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2 select-none">Rules Overview</h4>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs text-neutral-400">
                  {selectedDiscipline.rules.map((rule, i) => <li key={i}>{rule}</li>)}
                </ul>
              </div>
              <button 
                onClick={() => {
                  setSelectedDiscipline(null);
                  triggerToast(`Applied to compete in ${selectedDiscipline.name}! Registration packet sent to email.`);
                }}
                className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3 rounded-full text-sm select-none cursor-pointer"
              >
                APPLY FOR ENTRY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY PROGRAM DETAILS MODAL */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setSelectedCategory(null)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[480px] relative z-10 p-6.5 shadow-xl flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-brand-red text-brand-red flex items-center justify-center text-md font-black">
                  {selectedCategory.icon.length > 2 ? <i className={selectedCategory.icon} /> : selectedCategory.icon}
                </div>
                <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase">{selectedCategory.name}</h3>
              </div>
              <button onClick={() => setSelectedCategory(null)} className="text-neutral-400 hover:text-white">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            
            <div>
              <span className="bg-brand-red/10 text-brand-red text-3xs font-extrabold px-2.5 py-1 rounded-md border border-brand-red/20 select-none">
                {selectedCategory.ageGroup}
              </span>
              <p className="text-xs text-neutral-300 leading-normal font-medium mt-3.5">{selectedCategory.desc}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2 select-none">Syllabus Overview</h4>
              <ul className="list-decimal pl-4.5 flex flex-col gap-1.5 text-xs text-neutral-400">
                {selectedCategory.details.map((detail, i) => <li key={i}>{detail}</li>)}
              </ul>
            </div>

            <button 
              onClick={() => {
                setSelectedCategory(null);
                triggerToast(`Registered for ${selectedCategory.name} learning workshops! Check inbox for syllabus.`);
              }}
              className="w-full bg-brand-red hover:bg-brand-red/90 text-white font-bold py-3 rounded-full text-sm select-none cursor-pointer"
            >
              ENROLL IN PROGRAM
            </button>
          </div>
        </div>
      )}

      {/* PAST EVENT DETAIL MODAL */}
      {selectedPastEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div onClick={() => setSelectedPastEvent(null)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="bg-brand-card border border-brand-border rounded-2xl w-11/12 max-w-[480px] relative z-10 p-6.5 shadow-xl flex flex-col gap-4.5">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <h3 className="text-lg font-bold font-['Exo_2'] text-white uppercase">{selectedPastEvent.title}</h3>
              <button onClick={() => setSelectedPastEvent(null)} className="text-neutral-400 hover:text-white">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            
            <div className="text-xs text-neutral-300 leading-normal font-medium">
              <span className="text-neutral-500 font-bold block text-3xs uppercase tracking-wider mb-0.5">Date Held</span>
              {selectedPastEvent.date}
            </div>

            <div className="text-xs text-neutral-300 leading-normal font-medium">
              <span className="text-neutral-500 font-bold block text-3xs uppercase tracking-wider mb-0.5">Summary</span>
              {selectedPastEvent.desc}
            </div>

            <div className="grid grid-cols-2 gap-4 bg-neutral-900/60 border border-brand-border rounded-xl p-4">
              <div>
                <span className="text-amber-400 font-extrabold text-[10px] uppercase tracking-wider block mb-0.5">🥇 First Place</span>
                <span className="font-bold text-xs text-white">{selectedPastEvent.winner}</span>
              </div>
              <div>
                <span className="text-neutral-400 font-extrabold text-[10px] uppercase tracking-wider block mb-0.5">🥈 Runner Up</span>
                <span className="font-bold text-xs text-white">{selectedPastEvent.runnerUp}</span>
              </div>
            </div>

            <div className="bg-brand-red/5 border border-brand-red/10 rounded-xl p-4 text-xs">
              <span className="text-brand-red font-extrabold text-[10px] uppercase tracking-wider block mb-0.5">🏆 Tournament MVP</span>
              <span className="font-bold text-white">{selectedPastEvent.mvp}</span>
            </div>

            <button 
              onClick={() => setSelectedPastEvent(null)}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-2.8 rounded-full text-sm select-none cursor-pointer"
            >
              CLOSE DETAILS
            </button>
          </div>
        </div>
      )}

      {/* WATCH LIVE VIDEO STREAM OVERLAY */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in bg-black/90">
          <div onClick={() => setIsVideoOpen(false)} className="absolute inset-0 cursor-pointer" />
          <button 
            onClick={() => setIsVideoOpen(false)} 
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-neutral-900 border border-brand-border text-white flex items-center justify-center hover:bg-neutral-800 transition-colors z-20"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
          
          <div className="w-11/12 max-w-[854px] aspect-video bg-neutral-950 border border-brand-border rounded-2xl overflow-hidden relative z-10 shadow-2xl">
            {/* Embedded YouTube video playing combat robot battle */}
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/5a3dGvMhL2c?autoplay=1" 
              title="BotLeague Live Stream" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            />
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
