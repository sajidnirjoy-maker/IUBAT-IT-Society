/* ============================================================
   IUBAT IT Society - Main JavaScript
   ============================================================ */

// ---- Wings Data ----
const wingsData = [
  {
    id: 1,
    name: "Programming Wing",
    icon: "💻",
    color: "#00d4ff",
    bg: "rgba(0,212,255,0.12)",
    desc: "Fostering coding culture through hackathons, coding contests, and collaborative development projects for all skill levels.",
    members: [
      { name: "Arif Hossain", role: "Wing Lead", initials: "AH", color: "#00d4ff" },
      { name: "Nadia Islam", role: "Sr. Programmer", initials: "NI", color: "#7c3aed" },
      { name: "Rafiq Ahmed", role: "Programmer", initials: "RA", color: "#10b981" }
    ]
  },
  {
    id: 2,
    name: "Media & Content Wing",
    icon: "📸",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    desc: "Creating compelling digital content, managing social media, and documenting the society's journey through visual storytelling.",
    members: [
      { name: "Sadia Khanam", role: "Wing Lead", initials: "SK", color: "#f59e0b" },
      { name: "Tanvir Alam", role: "Content Creator", initials: "TA", color: "#00d4ff" },
      { name: "Priya Roy", role: "Photographer", initials: "PR", color: "#ec4899" }
    ]
  },
  {
    id: 3,
    name: "Sports Wing",
    icon: "⚽",
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
    desc: "Promoting physical fitness, team spirit, and healthy competition through various inter-university sporting events.",
    members: [
      { name: "Karim Uddin", role: "Wing Lead", initials: "KU", color: "#10b981" },
      { name: "Sumaiya Begum", role: "Co-Lead", initials: "SB", color: "#7c3aed" },
      { name: "Masum Billah", role: "Coordinator", initials: "MB", color: "#f59e0b" }
    ]
  },
  {
    id: 4,
    name: "Student Relationship Wing",
    icon: "🤝",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.12)",
    desc: "Building bridges between students, faculty, and alumni to create a strong, supportive academic community.",
    members: [
      { name: "Fatema Akter", role: "Wing Lead", initials: "FA", color: "#7c3aed" },
      { name: "Rahim Chowdhury", role: "Sr. Executive", initials: "RC", color: "#00d4ff" },
      { name: "Mila Haque", role: "Executive", initials: "MH", color: "#10b981" }
    ]
  },
  {
    id: 5,
    name: "Finance Wing",
    icon: "💰",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.12)",
    desc: "Managing the society's financial resources, budgeting for events, and ensuring financial transparency and accountability.",
    members: [
      { name: "Jahid Hassan", role: "Wing Lead", initials: "JH", color: "#f43f5e" },
      { name: "Anika Sultana", role: "Treasurer", initials: "AS", color: "#f59e0b" },
      { name: "Sabbir Khan", role: "Auditor", initials: "SK", color: "#00d4ff" }
    ]
  },
  {
    id: 6,
    name: "Cultural Wing",
    icon: "🎭",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.12)",
    desc: "Celebrating diversity through cultural programs, festivals, drama, music, and art exhibitions throughout the year.",
    members: [
      { name: "Rimi Akter", role: "Wing Lead", initials: "RA", color: "#ec4899" },
      { name: "Shahid Mahmud", role: "Co-Lead", initials: "SM", color: "#f59e0b" },
      { name: "Tania Islam", role: "Performer", initials: "TI", color: "#7c3aed" }
    ]
  },
  {
    id: 7,
    name: "Event Management Wing",
    icon: "🎪",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    desc: "Planning and executing impactful events—from workshops and seminars to national-scale tech fests.",
    members: [
      { name: "Mizanur Rahman", role: "Wing Lead", initials: "MR", color: "#06b6d4" },
      { name: "Nusrat Jahan", role: "Sr. Manager", initials: "NJ", color: "#10b981" },
      { name: "Farhan Hossain", role: "Coordinator", initials: "FH", color: "#f43f5e" }
    ]
  },
  {
    id: 8,
    name: "Research & Development Wing",
    icon: "🔬",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.12)",
    desc: "Driving innovation through research projects, academic papers, and collaborative development of cutting-edge solutions.",
    members: [
      { name: "Dr. Imran Ali", role: "Wing Lead", initials: "IA", color: "#8b5cf6" },
      { name: "Laboni Dutta", role: "Researcher", initials: "LD", color: "#00d4ff" },
      { name: "Nasim Uddin", role: "Developer", initials: "NU", color: "#10b981" }
    ]
  },
  {
    id: 9,
    name: "Design & Creative Wing",
    icon: "🎨",
    color: "#f97316",
    bg: "rgba(249,115,22,0.12)",
    desc: "Crafting the visual identity of the society through UI/UX design, branding, graphics, and creative multimedia production.",
    members: [
      { name: "Shirin Akter", role: "Wing Lead", initials: "SA", color: "#f97316" },
      { name: "Biplab Sen", role: "UI Designer", initials: "BS", color: "#ec4899" },
      { name: "Khadijar Banu", role: "Graphic Artist", initials: "KB", color: "#7c3aed" }
    ]
  },
  {
    id: 10,
    name: "Cyber Security Wing",
    icon: "🛡️",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
    desc: "Educating students on ethical hacking, digital safety, CTF challenges, and building a security-first mindset.",
    members: [
      { name: "Rakib Hasan", role: "Wing Lead", initials: "RH", color: "#22c55e" },
      { name: "Mouri Islam", role: "Security Analyst", initials: "MI", color: "#00d4ff" },
      { name: "Tarek Aziz", role: "CTF Champion", initials: "TA", color: "#f43f5e" }
    ]
  }
];

// ---- Team Data ----
const teamData = [
  { name: "Md. Zahirul Islam", position: "President", initials: "ZI", color: "#00d4ff", dept: "CSE" },
  { name: "Tasnim Akter", position: "Vice President", initials: "TA", color: "#7c3aed", dept: "EEE" },
  { name: "Shaon Ahmed", position: "General Secretary", initials: "SA", color: "#10b981", dept: "CSE" },
  { name: "Rafia Noor", position: "Joint Secretary", initials: "RN", color: "#f59e0b", dept: "BBA" },
  { name: "Imtiaz Hasan", position: "Treasurer", initials: "IH", color: "#f43f5e", dept: "CSE" },
  { name: "Sumaiya Afrin", position: "Assistant Treasurer", initials: "SA", color: "#ec4899", dept: "EEE" },
  { name: "Mamun Rashid", position: "PRO", initials: "MR", color: "#06b6d4", dept: "MBA" },
  { name: "Laila Islam", position: "Cultural Secretary", initials: "LI", color: "#8b5cf6", dept: "English" }
];

// ---- Events Data ----
const eventsData = {
  upcoming: [
    { title: "IIT Fest 2025", date: "Dec 15, 2025", desc: "Our flagship annual tech festival with competitions, workshops, and keynote speakers.", emoji: "🚀", tag: "Festival", location: "IUBAT Campus", time: "9:00 AM" },
    { title: "Hackathon 3.0", date: "Nov 28, 2025", desc: "48-hour hackathon challenge for innovative solutions to real-world problems.", emoji: "⚡", tag: "Competition", location: "ICT Building", time: "10:00 AM" },
    { title: "Cyber Security Workshop", date: "Nov 10, 2025", desc: "Hands-on workshop on ethical hacking, penetration testing, and digital forensics.", emoji: "🛡️", tag: "Workshop", location: "Lab 301", time: "2:00 PM" }
  ],
  past: [
    { title: "Programming Contest 2024", date: "Sep 20, 2024", desc: "Inter-university competitive programming contest with 200+ participants from 15 universities.", emoji: "💻", tag: "Competition", location: "IUBAT", time: "9:00 AM" },
    { title: "Tech Career Fair", date: "Aug 5, 2024", desc: "Career fair connecting students with top tech companies for internship and job opportunities.", emoji: "🏢", tag: "Career", location: "Auditorium", time: "11:00 AM" },
    { title: "App Dev Bootcamp", date: "Jul 12, 2024", desc: "3-day intensive mobile app development bootcamp for Android and iOS platforms.", emoji: "📱", tag: "Workshop", location: "Lab 201", time: "10:00 AM" }
  ]
};

// ---- Gallery Data ----
const galleryData = [
  { emoji: "🚀", label: "IIT Fest 2024", category: "events", large: true },
  { emoji: "💻", label: "Hackathon Night", category: "competitions" },
  { emoji: "🎓", label: "Orientation Day", category: "campus", tall: true },
  { emoji: "🏆", label: "Award Ceremony", category: "events" },
  { emoji: "🛡️", label: "Security Workshop", category: "workshops" },
  { emoji: "🎨", label: "Design Sprint", category: "workshops" },
  { emoji: "📸", label: "Photo Walk", category: "campus", large: true },
  { emoji: "⚽", label: "Sports Day", category: "sports" },
  { emoji: "🎭", label: "Cultural Night", category: "events" }
];

// ============================================================
// RENDER FUNCTIONS
// ============================================================

// ---- Render Wings ----
function renderWings(filter = 'all') {
  const container = document.getElementById('wings-container');
  if (!container) return;
  container.innerHTML = '';
  const filtered = filter === 'all' ? wingsData : wingsData.filter((_, i) => i < 4);
  wingsData.forEach((wing, idx) => {
    const card = document.createElement('div');
    card.className = 'wing-card reveal';
    card.style.transitionDelay = `${(idx % 2) * 0.1}s`;
    card.innerHTML = `
      <div class="wing-header">
        <div class="wing-icon" style="background:${wing.bg}; color:${wing.color};">${wing.icon}</div>
        <div>
          <h3>${wing.name}</h3>
          <span class="badge badge-blue" style="font-size:0.7rem;">Wing</span>
        </div>
      </div>
      <p class="wing-desc">${wing.desc}</p>
      <div class="wing-members">
        ${wing.members.map(m => `
          <div class="member-card">
            <div class="member-avatar" style="background:${m.color};">${m.initials}</div>
            <div class="member-name">${m.name}</div>
            <div class="member-role">${m.role}</div>
          </div>
        `).join('')}
      </div>
    `;
    container.appendChild(card);
  });
  observeReveal();
}

// ---- Render Team ----
function renderTeam() {
  const container = document.getElementById('team-container');
  if (!container) return;
  container.innerHTML = '';
  teamData.forEach((member, idx) => {
    const card = document.createElement('div');
    card.className = 'team-card reveal';
    card.style.transitionDelay = `${(idx % 4) * 0.1}s`;
    card.innerHTML = `
      <div class="team-avatar" style="background:${member.color};">${member.initials}</div>
      <h3>${member.name}</h3>
      <div class="position">${member.position}</div>
      <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:14px;">${member.dept}</div>
      <div class="team-social">
        <a href="#" title="LinkedIn">in</a>
        <a href="#" title="Facebook">f</a>
        <a href="#" title="Email">✉</a>
      </div>
    `;
    container.appendChild(card);
  });
  observeReveal();
}

// ---- Render Events ----
function renderEvents(type = 'upcoming') {
  const container = document.getElementById('events-container');
  if (!container) return;
  container.innerHTML = '';
  const events = eventsData[type];
  events.forEach((ev, idx) => {
    const card = document.createElement('div');
    card.className = 'event-card reveal';
    card.style.transitionDelay = `${idx * 0.1}s`;
    const tagClass = ev.tag === 'Competition' ? 'badge-blue' : ev.tag === 'Workshop' ? 'badge-purple' : ev.tag === 'Career' ? 'badge-green' : 'badge-orange';
    const bannerColors = ['#0a1628', '#0d1520', '#0a1225'];
    card.innerHTML = `
      <div class="event-banner" style="background: linear-gradient(135deg, ${bannerColors[idx % 3]}, #131929);">
        <span style="font-size:4rem;">${ev.emoji}</span>
        <div class="event-date-badge">📅 ${ev.date}</div>
      </div>
      <div class="event-body">
        <span class="badge ${tagClass}" style="margin-bottom:10px;">${ev.tag}</span>
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="event-meta">
          <span>📍 ${ev.location}</span>
          <span>⏰ ${ev.time}</span>
        </div>
        <a href="#" class="btn btn-outline btn-sm">${type === 'upcoming' ? 'Register Now' : 'View Details'}</a>
      </div>
    `;
    container.appendChild(card);
  });
  observeReveal();
}

// ---- Render Gallery ----
function renderGallery() {
  const container = document.getElementById('gallery-container');
  if (!container) return;
  container.innerHTML = '';
  galleryData.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = `gallery-item${item.large ? ' large' : ''}${item.tall ? ' tall' : ''}`;
    el.dataset.category = item.category;
    el.innerHTML = `
      <div class="gallery-emoji">${item.emoji}</div>
      <div class="gallery-overlay">
        <span>🔍</span>
        <span>${item.label}</span>
      </div>
    `;
    container.appendChild(el);
  });
}

// ============================================================
// NAVBAR
// ============================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // Hamburger
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });

  // Active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============================================================
// CONTACT FORM VALIDATION
// ============================================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const msgEl = document.getElementById('form-msg');

    // Clear prev
    msgEl.className = 'form-msg';
    msgEl.textContent = '';

    // Validate
    if (!name || name.length < 2) {
      showMsg(msgEl, 'error', '⚠️ Please enter your full name (at least 2 characters).');
      return;
    }
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailReg.test(email)) {
      showMsg(msgEl, 'error', '⚠️ Please enter a valid email address.');
      return;
    }
    if (!subject) {
      showMsg(msgEl, 'error', '⚠️ Please select a subject.');
      return;
    }
    if (!message || message.length < 10) {
      showMsg(msgEl, 'error', '⚠️ Message must be at least 10 characters long.');
      return;
    }

    // Success
    showMsg(msgEl, 'success', '✅ Thank you! Your message has been sent. We\'ll get back to you soon.');
    form.reset();
  });
}

function showMsg(el, type, msg) {
  el.className = `form-msg ${type}`;
  el.textContent = msg;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================================
// EVENT TABS
// ============================================================
function initEventTabs() {
  const tabs = document.querySelectorAll('.events-tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderEvents(tab.dataset.type);
    });
  });
}

// ============================================================
// COUNTER ANIMATION (Home)
// ============================================================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    if (!target) return;
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current + (counter.dataset.suffix || '');
    }, 30);
  });
}

// ============================================================
// SMOOTH SCROLL (Fallback for older browsers)
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSmoothScroll();
  observeReveal();

  // Page-specific
  if (document.getElementById('wings-container')) renderWings();
  if (document.getElementById('team-container')) renderTeam();
  if (document.getElementById('events-container')) {
    renderEvents('upcoming');
    initEventTabs();
  }
  if (document.getElementById('gallery-container')) renderGallery();
  initContactForm();

  // Counter on home page
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    setTimeout(animateCounters, 600);
  }
});
