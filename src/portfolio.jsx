import { useState, useEffect, useRef } from "react";
import { GraduationCap, BookOpen, Calendar, MapPin, Dumbbell, Film, Laptop, Cpu, Coffee, Palette, Sparkles, Mail, Heart } from "lucide-react";

const portfolioData = {
  name: "Harshini Bondila",
  title: "CS Student @ UT Dallas",
  subtitle: "Freshman · Builder · Curious Mind",
  bio: "Hey! I'm Harshini — a Computer Science freshman at the University of Texas at Dallas. I'm passionate about building things with code, always eager to learn, and constantly exploring what technology can do. When I'm not debugging, you'll find me at the gym or binge-watching a good series.",
  hobbies: ["Working out", "Watching movies & TV shows", "Exploring tech"],
  skills: [
    { name: "C / C++", level: 75, icon: <Cpu size={17} color="#8b5cf6" /> },
    { name: "Java", level: 70, icon: <Coffee size={17} color="#8b5cf6" /> },
    { name: "HTML / CSS", level: 80, icon: <Palette size={17} color="#8b5cf6" /> },
  ],
  contact: {
    email: "Hbondila@gmail.com",
    github: "https://github.com/Harshi2007176",
  },
};

const GitHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5Z"/>
  </svg>
);

function SkillBar({ skill, index }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      background: "rgba(255,255,255,0.75)",
      borderRadius: "20px",
      padding: "20px 24px",
      boxShadow: "0 4px 20px rgba(109,40,217,0.08)",
      border: "2px solid rgba(255,255,255,0.95)",
      animationDelay: `${index * 0.12}s`,
      animation: "fadeUp 0.6s ease both",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontFamily:"'Nunito', sans-serif", fontWeight:800, fontSize:"15px", color:"#2e1065", display:"flex", alignItems:"center", gap:"8px" }}>
            {skill.icon} {skill.name}
          </span>
        </div>
        <span style={{ fontFamily:"'DM Mono', monospace", fontSize:"13px", color:"#7c3aed", fontWeight:800, background:"#ede9fe", padding:"2px 10px", borderRadius:"100px" }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ background: "#ddd6fe", borderRadius: "100px", height: "9px", overflow: "hidden" }}>
        <div style={{
          width: animated ? `${skill.level}%` : "0%",
          height: "100%",
          background: "linear-gradient(90deg, #c4b5fd, #8b5cf6, #7c3aed)",
          borderRadius: "100px",
          transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${index * 0.15}s`,
        }} />
      </div>
    </div>
  );
}

function WaveDivider({ from, to }) {
  return (
    <div style={{ background: from, lineHeight: 0, display: "block" }}>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" style={{ width: "100%", height: "70px", display: "block" }}>
        <path d="M0,35 C360,8 720,58 1080,32 C1260,19 1380,45 1440,35 L1440,70 L0,70 Z" fill={to} opacity="0.35"/>
        <path d="M0,48 C240,22 480,64 720,46 C960,28 1200,60 1440,48 L1440,70 L0,70 Z" fill={to} opacity="0.55"/>
        <path d="M0,58 C180,44 360,66 540,56 C720,46 900,62 1080,54 C1260,46 1380,60 1440,58 L1440,70 L0,70 Z" fill={to} opacity="1"/>
      </svg>
    </div>
  );
}

function Section({ id, children, style = {}, innerStyle = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} style={style}>
      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        ...innerStyle
      }}>
        {children}
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    const sections = ["home", "about", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id); });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLinks = ["home", "about", "skills", "contact"];

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: "#f5f3ff", minHeight: "100%", color: "#2e1065" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { scroll-behavior: smooth; background: #f5f3ff; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .nav-link {
          text-decoration: none;
          font-family: 'Nunito', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #64748b;
          padding: 6px 14px;
          border-radius: 100px;
          transition: all 0.2s ease;
          cursor: pointer;
          border: none;
          background: none;
          letter-spacing: 0.5px;
          text-transform: capitalize;
        }
        .nav-link:hover { color: #7c3aed; background: #ede9fe; }
        .nav-link.active { color: #7c3aed; background: #ede9fe; font-weight: 700; }
        .btn-primary {
          background: linear-gradient(135deg, #9333ea, #7c3aed);
          color: white;
          border: none;
          padding: 13px 30px;
          border-radius: 100px;
          font-family: 'Nunito', sans-serif;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 6px 20px rgba(124,58,237,0.4), 0 2px 0 #6d28d9;
          letter-spacing: 0.2px;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(124,58,237,0.45), 0 2px 0 #6d28d9; }
        .btn-outline {
          background: rgba(255,255,255,0.65);
          backdrop-filter: blur(8px);
          color: #7c3aed;
          border: 2px solid rgba(139,92,246,0.55);
          padding: 11px 28px;
          border-radius: 100px;
          font-family: 'Nunito', sans-serif;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.25s ease;
          text-decoration: none;
          display: inline-block;
        }
        .btn-outline:hover { background: rgba(255,255,255,0.85); transform: translateY(-2px); }
        .contact-card {
          background: rgba(255,255,255,0.75);
          border-radius: 20px;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 20px rgba(109,40,217,0.08);
          border: 2px solid rgba(255,255,255,0.95);
          text-decoration: none;
          color: inherit;
          transition: all 0.25s ease;
        }
        .contact-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(109,40,217,0.15); }
        .hobby-tag {
          background: #ede9fe;
          color: #6d28d9;
          border: 1.5px solid #ddd6fe;
          border-radius: 100px;
          padding: 5px 13px;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        @media (max-width: 600px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(255,255,255,0.6)",
        backdropFilter: "blur(16px)",
        borderBottom: "2px solid rgba(255,255,255,0.7)",
        padding: "0 24px",
        height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "18px", color: "#4c1d95", letterSpacing: "-0.5px" }}>
          Harshini <span style={{ color: "#8b5cf6" }}>Bondila</span>
        </span>
        <div style={{ display: "flex", gap: "4px" }}>
          {navLinks.map(link => (
            <button key={link} className={`nav-link ${activeNav === link ? "active" : ""}`} onClick={() => scrollTo(link)}>
              {link}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "80px 24px 0px",
        position: "relative",
        overflow: "hidden",
        background: "#c4b5fd",
      }}>
        {/* Blob SVGs */}
        <svg style={{ position:"absolute", top:"-50px", right:"-40px", width:"240px", height:"240px", opacity:0.5, pointerEvents:"none" }} viewBox="0 0 200 200">
          <path fill="#a78bfa" d="M44,-62C56,-52,63,-36,68,-19C73,-2,76,16,70,31C64,46,49,58,33,65C17,72,-1,73,-18,68C-35,63,-51,51,-61,36C-71,21,-75,2,-70,-15C-65,-32,-51,-47,-36,-57C-21,-67,-5,-72,11,-70C27,-68,32,-72,44,-62Z" transform="translate(100 100)"/>
        </svg>
        <svg style={{ position:"absolute", bottom:"-30px", left:"-20px", width:"180px", height:"180px", opacity:0.4, pointerEvents:"none" }} viewBox="0 0 200 200">
          <path fill="#ddd6fe" d="M38,-54C48,-44,54,-29,58,-13C62,3,64,20,57,33C50,46,35,55,19,61C3,67,-14,70,-28,64C-42,58,-53,43,-59,27C-65,11,-66,-6,-60,-21C-54,-36,-41,-49,-27,-57C-13,-65,2,-68,16,-63C30,-58,28,-64,38,-54Z" transform="translate(100 100)"/>
        </svg>

        {/* Star sparkles */}
        <svg style={{ position:"absolute", top:"80px", left:"60px", width:"20px", height:"20px", opacity:0.7, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#7c3aed"><path d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5Z"/></svg>
        <svg style={{ position:"absolute", top:"120px", right:"70px", width:"14px", height:"14px", opacity:0.5, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#a78bfa"><path d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5Z"/></svg>
        <svg style={{ position:"absolute", bottom:"80px", right:"50px", width:"18px", height:"18px", opacity:0.6, pointerEvents:"none" }} viewBox="0 0 24 24" fill="#8b5cf6"><path d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5Z"/></svg>

        <div style={{ maxWidth: "680px", textAlign: "center", animation: "fadeUp 0.8s ease both" }}>
          {/* Avatar — blobby frame */}
          <div style={{
            width: "100px", height: "100px",
            background: "linear-gradient(135deg, #ede9fe, #ddd6fe, #c4b5fd)",
            borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%",
            border: "3px solid rgba(255,255,255,0.9)",
            boxShadow: "0 0 0 6px rgba(255,255,255,0.4), 0 8px 28px rgba(109,40,217,0.25)",
            margin: "0 auto 20px",
            overflow: "hidden",
          }} />

          <div style={{
            display: "inline-flex", alignItems: "center", gap: "7px",
            background: "rgba(255,255,255,0.65)",
            backdropFilter: "blur(12px)",
            border: "2px solid rgba(255,255,255,0.85)",
            borderRadius: "100px", padding: "6px 16px",
            marginBottom: "20px",
            animation: "fadeUp 0.8s ease 0.1s both",
          }}>
            <span style={{ width:"8px", height:"8px", background:"#4ade80", borderRadius:"50%", boxShadow:"0 0 6px #4ade80", animation:"pulse 2s infinite", flexShrink:0 }} />
            <span style={{ fontSize:"13px", fontWeight:800, color:"#6d28d9" }}>CS Freshman @ UT Dallas</span>
          </div>

          <h1 style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(42px, 8vw, 72px)",
            lineHeight: 1.05,
            letterSpacing: "-1.5px",
            color: "#2e1065",
            marginBottom: "16px",
            animation: "fadeUp 0.8s ease 0.2s both",
          }}>
            Harshini<br />
            <span style={{ color: "#7c3aed" }}>Bondila</span>
          </h1>

          <p style={{
            fontSize: "17px", color: "#5b21b6", lineHeight: 1.7,
            marginBottom: "36px", fontWeight: 600,
            animation: "fadeUp 0.8s ease 0.3s both",
          }}>
            Passionate about writing clean code, solving problems,<br />and building things that matter.
          </p>

          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.4s both" }}>
            <button className="btn-primary" onClick={() => scrollTo("contact")}>Get in touch</button>
            <button className="btn-outline" onClick={() => scrollTo("about")}>About me</button>
          </div>
        </div>

        {/* Wavy divider */}
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" style={{ position:"absolute", bottom:0, left:0, right:0, width:"100%", height:"70px", display:"block" }} xmlns="http://www.w3.org/2000/svg">
          <path d="M0,35 C360,8 720,58 1080,32 C1260,19 1380,45 1440,35 L1440,70 L0,70 Z" fill="#f5f3ff" opacity="0.35"/>
          <path d="M0,48 C240,22 480,64 720,46 C960,28 1200,60 1440,48 L1440,70 L0,70 Z" fill="#f5f3ff" opacity="0.55"/>
          <path d="M0,58 C180,44 360,66 540,56 C720,46 900,62 1080,54 C1260,46 1380,60 1440,58 L1440,70 L0,70 Z" fill="#f5f3ff" opacity="1"/>
        </svg>
      </section>

      {/* ABOUT */}
      <Section id="about"
        style={{ background: "#f5f3ff" }}
        innerStyle={{ padding: "80px 24px", maxWidth: "860px", margin: "0 auto" }}
      >
        <div style={{ textAlign:"center", marginBottom:"48px" }}>
          <span style={{
            display:"inline-flex", alignItems:"center", gap:"6px",
            background:"rgba(139,92,246,0.12)", color:"#7c3aed",
            fontSize:"12px", fontWeight:800, letterSpacing:"2px",
            textTransform:"uppercase", borderRadius:"100px",
            padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
            marginBottom:"10px",
          }}>
            <StarIcon /> Who I am
          </span>
          <h2 style={{ fontFamily:"'Nunito', sans-serif", fontWeight:900, fontSize:"clamp(32px, 5vw, 48px)", letterSpacing:"-1px", marginTop:"8px", color:"#2e1065" }}>
            About Me
          </h2>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.75)",
          borderRadius: "24px",
          padding: "clamp(28px, 5vw, 48px)",
          boxShadow: "0 8px 32px rgba(109,40,217,0.1)",
          border: "2px solid rgba(255,255,255,0.95)",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px",
        }}>
          <div>
            <p style={{ fontSize:"15px", lineHeight:1.85, color:"#4c1d95", opacity:0.85, marginBottom:"24px", fontWeight:500 }}>
              {portfolioData.bio}
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
              {portfolioData.hobbies.map((h, i) => {
                const icons = [<Dumbbell size={13} />, <Film size={13} />, <Laptop size={13} />];
                return (
                  <span key={i} className="hobby-tag">
                    {icons[i]} {h}
                  </span>
                );
              })}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { icon: <GraduationCap size={18} />, label: "University", value: "UT Dallas" },
              { icon: <BookOpen size={18} />, label: "Major", value: "Computer Science" },
              { icon: <Calendar size={18} />, label: "Year", value: "Freshman (2024–2028)" },
              { icon: <MapPin size={18} />, label: "Location", value: "Dallas, TX" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{
                  width:"40px", height:"40px",
                  background:"linear-gradient(135deg, #ede9fe, #ddd6fe)",
                  borderRadius:"14px",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  flexShrink:0,
                  border:"1.5px solid rgba(196,181,253,0.5)",
                  color:"#7c3aed",
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize:"10px", fontWeight:800, color:"#a78bfa", letterSpacing:"1.5px", textTransform:"uppercase" }}>{item.label}</div>
                  <div style={{ fontSize:"14px", fontWeight:700, color:"#2e1065" }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <WaveDivider from="#f5f3ff" to="#ede9fe" />

      {/* SKILLS */}
      <Section id="skills"
        style={{ background: "#ede9fe" }}
        innerStyle={{ padding: "80px 24px", maxWidth: "860px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            display:"inline-flex", alignItems:"center", gap:"6px",
            background:"rgba(139,92,246,0.12)", color:"#7c3aed",
            fontSize:"12px", fontWeight:800, letterSpacing:"2px",
            textTransform:"uppercase", borderRadius:"100px",
            padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
            marginBottom:"10px",
          }}>
            <StarIcon /> What I know
          </span>
          <h2 style={{ fontFamily:"'Nunito', sans-serif", fontWeight:900, fontSize:"clamp(32px, 5vw, 48px)", letterSpacing:"-1px", marginTop:"8px", color:"#2e1065" }}>
            Skills
          </h2>
          <p style={{ color:"#5b21b6", marginTop:"12px", fontSize:"16px", fontWeight:500 }}>Languages I've been learning and working with</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {portfolioData.skills.map((skill, i) => (
            <SkillBar key={i} skill={skill} index={i} />
          ))}
        </div>

        {/* Learning banner */}
        <div style={{
          marginTop: "32px",
          background: "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))",
          border: "2px solid rgba(255,255,255,0.9)",
          borderRadius: "20px",
          padding: "18px 22px",
          display: "flex", alignItems: "center", gap: "16px",
          boxShadow: "0 4px 16px rgba(109,40,217,0.1)",
        }}>
          <GraduationCap size={22} color="#7c3aed" style={{ flexShrink:0 }} />
          <div>
            <div style={{ fontWeight:800, color:"#4c1d95", fontSize:"14px", marginBottom:"3px" }}>Always learning</div>
            <div style={{ color:"#6d28d9", fontSize:"13px", fontWeight:500 }}>Exploring data structures, algorithms, and more as a CS freshman — just getting started!</div>
          </div>
        </div>
      </Section>

      <WaveDivider from="#ede9fe" to="#fdf6ee" />

      {/* CONTACT */}
      <Section id="contact"
        style={{ background: "#fdf6ee" }}
        innerStyle={{ padding: "80px 24px 100px", maxWidth: "660px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            display:"inline-flex", alignItems:"center", gap:"6px",
            background:"rgba(139,92,246,0.12)", color:"#7c3aed",
            fontSize:"12px", fontWeight:800, letterSpacing:"2px",
            textTransform:"uppercase", borderRadius:"100px",
            padding:"4px 14px", border:"1.5px solid rgba(139,92,246,0.25)",
            marginBottom:"10px",
          }}>
            <StarIcon /> Say hello
          </span>
          <h2 style={{ fontFamily:"'Nunito', sans-serif", fontWeight:900, fontSize:"clamp(32px, 5vw, 48px)", letterSpacing:"-1px", marginTop:"8px", color:"#2e1065" }}>
            Contact
          </h2>
          <p style={{ color:"#5b21b6", marginTop:"12px", fontSize:"16px", fontWeight:500 }}>I'd love to connect — whether it's to collaborate, learn, or just chat!</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <a className="contact-card" href={`mailto:${portfolioData.contact.email}`}>
            <div style={{
              width:"48px", height:"48px",
              background:"linear-gradient(135deg, #ede9fe, #ddd6fe)",
              borderRadius:"16px",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#7c3aed", flexShrink:0,
              border:"1.5px solid rgba(196,181,253,0.5)",
            }}>
              <Mail size={22} />
            </div>
            <div>
              <div style={{ fontSize:"11px", fontWeight:800, color:"#a78bfa", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:"2px" }}>Email</div>
              <div style={{ fontWeight:700, color:"#2e1065", fontSize:"15px" }}>{portfolioData.contact.email}</div>
            </div>
          </a>

          <a className="contact-card" href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer">
            <div style={{
              width:"48px", height:"48px",
              background:"linear-gradient(135deg, #ede9fe, #ddd6fe)",
              borderRadius:"16px",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#7c3aed", flexShrink:0,
              border:"1.5px solid rgba(196,181,253,0.5)",
            }}>
              <GitHubIcon />
            </div>
            <div>
              <div style={{ fontSize:"11px", fontWeight:800, color:"#a78bfa", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:"2px" }}>GitHub</div>
              <div style={{ fontWeight:700, color:"#2e1065", fontSize:"15px" }}>github.com/Harshi2007176</div>
            </div>
          </a>
        </div>

        <p style={{ textAlign:"center", color:"#9333ea", fontSize:"13px", marginTop:"40px", fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", gap:"6px" }}>
          Made with <Heart size={14} style={{ fill:"#9333ea", stroke:"#9333ea" }} /> by Harshini Bondila
        </p>
      </Section>
    </div>
  );
}
