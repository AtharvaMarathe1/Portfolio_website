import { useEffect } from 'react';

/* ═══════════════════════════════════════════════════════════
   SHARED DATA
═══════════════════════════════════════════════════════════ */
export const DATA = {
  name: 'Atharva Marathe',
  initials: 'AM',
  title: 'Full Stack Developer',
  subtitle: 'Assistant Systems Engineer @ TCS | Spring Boot · React · AWS',
  email: 'apmarathe10@gmail.com',
  phone: '+91 8329632714',
  github: 'https://github.com/AtharvaMarathe1',
  dob: '12 Sep 2003',
  location: 'Pune, India',

  roles: ['Full Stack Developer', 'Spring Boot Engineer', 'AWS Certified Architect', 'ML Tinkerer'],

  stats: [
    { value: 1, suffix: '+', label: 'Years building' },
    { value: 5, suffix: '', label: 'Projects shipped' },
    { value: 4, suffix: '', label: 'Certifications' },
    { value: 8.15, suffix: '', label: 'CGPA @ VIT', decimals: 2 },
  ],

  experience: [
    {
      role: 'Assistant Systems Engineer',
      company: 'Tata Consultancy Services (TCS) · Mumbai, India',
      date: 'Nov 2025 – Present',
      icon: '🏢',
      bullets: ['Working on Spring Boot and Linux-based enterprise solutions'],
      tags: ['Spring Boot', 'Linux', 'Microservices', 'Enterprise'],
    },
    {
      role: 'Full Stack Development & AI Integration Intern',
      company: 'Daira Edtech · Pune, India (Remote)',
      date: 'Jun 2025 – Oct 2025',
      icon: '🤖',
      bullets: [
        'Built TensorFlow CNN for handwriting-based learning difficulty and psychology analysis',
        'Applied contrast enhancement and alphabet bounding boxes for feature extraction',
        'Deployed via TFLite and TF.js (React) for cross-platform use',
      ],
      tags: ['TensorFlow', 'React', 'TF.js', 'TFLite', 'CNN'],
    },
  ],

  projects: [
    {
      slug: 'quantum-gan',
      category: 'AI / ML',
      year: '2025',
      icon: '🔬',
      title: 'Quantum-Enhanced Generative AI for Underwater Image Enhancement',
      desc: 'Developed a hybrid Quantum GAN combining quantum circuits and CNNs for underwater image enhancement. Integrated Cirq, SymPy, and PyTorch to build trainable quantum layers within an encoder-decoder generator. Implemented adversarial training using PyTorch Lightning, with MSE, L1, and VGG-based perceptual losses.',
      tags: ['Quantum Computing', 'GAN', 'PyTorch', 'Cirq', 'SymPy', 'PyTorch Lightning', 'CNN'],
      github: null,
      live: null,
    },
    {
      slug: 'library-management-system',
      category: 'Backend',
      year: '2025',
      featured: true,
      icon: '📚',
      title: 'Library Management System',
      desc: 'Enterprise-grade library platform built with Spring Boot microservices. Utilises Eureka Server for service registration, Feign Client for inter-service communication, and Angular for a rich, responsive UI.',
      tags: ['Spring Boot', 'Microservices', 'Eureka', 'Feign Client', 'Angular', 'Spring MVC'],
      github: 'https://github.com/AtharvaMarathe1/Library-Management-System-SpringBoot-',
      live: null,
      // Drop the two UI screenshots into /public/projects/ with these names.
      images: [
        { src: '/projects/libra-1.png', caption: 'Admin dashboard' },
        { src: '/projects/libra-2.png', caption: 'Catalogue & circulation' },
      ],
      highlights: [
        'Seven independently deployable services: Discovery (Eureka), API Gateway, Book, Library, Inventory, Circulation and User.',
        'Spring Cloud Gateway with discovery-based dynamic routing and centralised CORS.',
        'Feign clients for declarative service-to-service calls.',
        'Admin UI for books, copies, libraries, members and borrow/return flows.',
      ],
      architecture: ['Admin UI', 'API Gateway', 'Eureka', 'Book', 'Library', 'Inventory', 'Circulation', 'User'],
    },
    {
      slug: 'aws-tic-tac-toe',
      category: 'Cloud',
      year: '2024',
      icon: '🎮',
      title: 'AWS Cloud-Based Tic Tac Toe',
      desc: 'React application with full game logic, component-based architecture, and state management. Deployed via AWS S3 static hosting. Backend expansion underway with AWS Lambda & DynamoDB for multiplayer state sync.',
      tags: ['React', 'AWS S3', 'AWS Lambda', 'DynamoDB', 'Serverless'],
      github: 'https://github.com/AtharvaMarathe1/tictac',
      live: null,
    },
    {
      slug: 'weather-app',
      category: 'Frontend',
      year: '2024',
      icon: '🌤️',
      title: 'Weather App',
      desc: 'Real-time weather application built in JavaScript that fetches live weather data from external APIs, displaying temperature, humidity, and conditions for any location worldwide.',
      tags: ['JavaScript', 'REST API', 'HTML/CSS'],
      github: 'https://github.com/AtharvaMarathe1/Weather',
      live: 'https://weather-nu-roan.vercel.app/',
    },
    {
      slug: 'url-shortener',
      category: 'Backend',
      year: '2024',
      icon: '🔗',
      title: 'URL Shortener',
      desc: 'A lightweight URL shortening service built with JavaScript. Converts long URLs into short, shareable links while tracking usage statistics.',
      tags: ['JavaScript', 'Node.js', 'REST API'],
      github: 'https://github.com/AtharvaMarathe1/URL-shortner',
      live: null,
    },
  ],

  skills: [
    {
      icon: '☁️',
      title: 'Cloud & DevOps',
      tags: ['AWS S3', 'AWS Lambda', 'DynamoDB', 'EC2', 'Google Cloud'],
    },
    {
      icon: '⚙️',
      title: 'Backend',
      tags: ['Spring Boot', 'Spring MVC', 'Microservices', 'REST API', 'Feign Client', 'Eureka', 'Linux'],
    },
    {
      icon: '🎨',
      title: 'Frontend',
      tags: ['React', 'Angular', 'HTML5', 'CSS3', 'TF.js'],
    },
    {
      icon: '🤖',
      title: 'AI / ML',
      tags: ['TensorFlow', 'TFLite', 'PyTorch', 'CUDA', 'CNN'],
    },
  ],

  certifications: [
    { icon: '🏆', name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', link: '/AWS Certified Solutions Architect - Associate certificate.pdf' },
    { icon: '☁️', name: 'Google Cloud Computing Foundation', issuer: 'Google Cloud', link: '#' },
    { icon: '🌐', name: 'Web-Verse: Web Development and Design', issuer: 'Android Club, VIT Chennai', link: null },
    { icon: '🔐', name: 'Ethical Hacking', issuer: 'NPTEL', link: "C:/Users/athar/Downloads/AtharvaSSCCertificate.jpg" },
  ],

  education: [
    {
      degree: 'BTech in Computer Science Engineering',
      school: 'Vellore Institute of Technology',
      score: 'CGPA: 8.15',
      year: '2021 – 2025 · Chennai',
    },
    {
      degree: 'Higher Secondary Education (12th)',
      school: 'Maharashtra State Board',
      score: '88.00%',
      year: '2021 · Pune',
    },
    {
      degree: 'Secondary Education (10th)',
      school: 'Maharashtra State Board',
      score: '84.40%',
      year: '2019 · Pune',
    },
  ],
};

/* ═══════════════════════════════════════════════════════════
   HOOK: Scroll Reveal
   Watches every .reveal element, including ones mounted later
   (route changes, project filters), and fades them in.
═══════════════════════════════════════════════════════════ */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const scan = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          el.classList.add('visible');
        } else {
          observer.observe(el);
        }
      });
    };

    const timer = setTimeout(scan, 60);
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
      clearTimeout(timer);
    };
  }, []);
}
