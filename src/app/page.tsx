"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const financesProject = {
  href: "https://finances.juanvera.dev/",
  image: "/finances-dashboard.webp",
  imageAlt: "Finances dashboard with sample accounts, investments, debts, and upcoming bills",
  stack: ["Next.js 16", "TypeScript", "Firestore", "Cloud Run"],
  summary: "An installable personal finance dashboard for accounts, investments, and debts across currencies, with interactive charts and payment reminders.",
};

const featuredProjectDetails = [
  {
    id: "terra-tachyon",
    name: "Terra Tachyon",
    href: "https://terratachyon.com/",
    color: "bg-cyan-600",
    image: "/terratachyon.webp",
    imageAlt: "Terra Tachyon homepage with the Oracle and Quiz cards and a glowing nucleus",
    stack: ["Next.js", "TypeScript", "Firestore", "Cloud Run"],
    summary: "A multilingual, server-rendered site with a daily oracle card draw, a personalized quiz, and a self-service content editor.",
    description: "Terra Tachyon pairs a multilingual brand site with interactive experiences. The team publishes changes to pages, translations, and media from its own editor, without a redeploy.",
    features: [
      "Server-side rendering with English, Spanish, and French content",
      "Daily oracle card draws and quiz results tailored to each visitor’s answers",
      "An editorial dashboard for pages, media, translations, oracle cards, and quizzes",
    ],
  },
  {
    id: "vink",
    name: "VINK",
    href: "https://vink.ar/",
    color: "bg-emerald-600",
    image: "/vink.webp",
    imageAlt: "VINK homepage introducing shareable storefronts and order management",
    detailImage: {
      src: "/vink-whatsapp.webp",
      alt: "VINK demo showing order confirmation and the prefilled WhatsApp message side by side",
    },
    stack: ["Next.js", "TypeScript", "Firestore", "Cloud Run", "Mercado Pago"],
    summary: "Server-rendered storefronts for independent shops, with a self-service shop editor, WhatsApp-ready orders, and monthly merchant subscriptions through Mercado Pago.",
    description: "VINK gives retailers a storefront they can share with a link and a dashboard where they can manage their catalog, inventory, and incoming orders.",
    features: [
      "Storefront editor for branding, layouts, and pages, plus public and private catalogs with product variants and stock",
      "WhatsApp checkout handoff with a prefilled message containing order items, quantities, and the total",
      "Recurring monthly subscriptions for merchants through Mercado Pago",
    ],
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(featuredProjectDetails[0].id);
  const [isGameSection, setIsGameSection] = useState(false);
  const [isInProjectsSection, setIsInProjectsSection] = useState(false);
  const [sidebarTop, setSidebarTop] = useState(32); // 32px = top-8

  // Calculate years that have passed since January of 2020
  const calculateYearsOfExperience = () => {
    const now = new Date();
    const start = new Date(2020, 0, 1);
    const diff = now.getTime() - start.getTime();
    return Math.round(diff / (1000 * 60 * 60 * 24 * 365));
  };

  const yearsOfExperience = calculateYearsOfExperience();

  // Handle scroll to update active project and game section state
  useEffect(() => {
    const handleScroll = () => {
      const projectSections = [
        ...featuredProjectDetails.map(({ id }) => id),
        'orilla-arquitectura', 'finances', 'encarga', 'mini-order', 'aws-lambda-proxy', 'unlucky-arcade',
        'hard-roots', 'karts', 'rpg', 'tenis', 'nightmare-2d',
      ];

      // Check if we're in the "All Projects" section
      const allProjectsSection = document.getElementById('all-projects-section');
      if (allProjectsSection) {
        const rect = allProjectsSection.getBoundingClientRect();
        
        // Check if we've scrolled past the All Projects section into Education or Contact
        const educationSection = document.getElementById('education-section');
        const contactSection = document.getElementById('contact-section');
        
        let isInEducationOrContact = false;
        
        // Check if Education section is visible in viewport
        if (educationSection) {
          const educationRect = educationSection.getBoundingClientRect();
          if (educationRect.top <= window.innerHeight * 0.5) {
            isInEducationOrContact = true;
          }
        }
        
        // Check if Contact section is visible in viewport
        if (contactSection) {
          const contactRect = contactSection.getBoundingClientRect();
          if (contactRect.top <= window.innerHeight * 0.5) {
            isInEducationOrContact = true;
          }
        }
        
        // Show sidebar when in All Projects section and not in Education/Contact sections
        const isInProjects = rect.top <= window.innerHeight * 0.5 && rect.bottom >= -100 && !isInEducationOrContact;
        setIsInProjectsSection(isInProjects);

        // Calculate dynamic top position for sidebar
        if (isInProjects) {
          const sectionTop = rect.top;
          const minTop = 32; // Minimum distance from top (2rem)
          const maxTop = Math.min(200, window.innerHeight * 0.1); // Maximum offset
          
          if (sectionTop > 0) {
            // Section is below viewport top, use dynamic positioning
            const dynamicTop = Math.max(minTop, Math.min(maxTop, sectionTop + minTop));
            setSidebarTop(dynamicTop);
          } else {
            // Section has scrolled past top, stick to minimum
            setSidebarTop(minTop);
          }
        }
        
        // Debug logging (remove in production)
        console.log('All Projects Section:', {
          top: rect.top,
          bottom: rect.bottom,
          windowHeight: window.innerHeight,
          isInProjects,
          sidebarTop: isInProjects ? sidebarTop : 'hidden'
        });
      }

      // Check if we're in the game section
      const gameSection = document.getElementById('games-section');
      if (gameSection) {
        const rect = gameSection.getBoundingClientRect();
        const isInGameSection = rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3;
        setIsGameSection(isInGameSection);
      }

      // Find the active project section based on scroll position
      let activeProjectFound = false;
      const viewportCenter = window.innerHeight / 2;
      
      for (const projectId of projectSections) {
        const element = document.getElementById(projectId);
        if (element && !activeProjectFound) {
          const rect = element.getBoundingClientRect();
          // Check if element is in the center viewport area
          if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            setActiveProject(projectId);
            activeProjectFound = true;
          }
        }
      }
    };

    // Call handleScroll initially to set the correct active project on page load
    handleScroll();

    // Use both scroll and resize events for better reliability
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sidebarTop]);

  const scrollToProject = (projectId: string) => {
    const element = document.getElementById(projectId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className={`min-h-screen text-gray-900 transition-all duration-1000 ease-in-out relative overflow-hidden ${isGameSection
      ? 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900'
      : 'bg-white'
      }`}>
      
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating Particles */}
        <div className={`absolute transition-opacity duration-1000 ${isGameSection ? 'opacity-30' : 'opacity-10'}`}>
          {/* Left side particles */}
          <div className="absolute left-4 top-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0s', animationDuration: '3s'}}></div>
          <div className="absolute left-12 top-1/3 w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
          <div className="absolute left-6 top-1/2 w-3 h-3 bg-indigo-400 rounded-full animate-pulse" style={{animationDelay: '2s', animationDuration: '5s'}}></div>
          <div className="absolute left-16 top-2/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.5s', animationDuration: '3.5s'}}></div>
          <div className="absolute left-8 top-3/4 w-2.5 h-2.5 bg-teal-400 rounded-full animate-pulse" style={{animationDelay: '1.5s', animationDuration: '4.5s'}}></div>
          
          {/* Right side particles */}
          <div className="absolute right-4 top-1/6 w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.8s', animationDuration: '3.2s'}}></div>
          <div className="absolute right-12 top-1/4 w-1 h-1 bg-rose-400 rounded-full animate-pulse" style={{animationDelay: '2.2s', animationDuration: '4.8s'}}></div>
          <div className="absolute right-6 top-2/5 w-3 h-3 bg-violet-400 rounded-full animate-bounce" style={{animationDelay: '1.8s', animationDuration: '3.8s'}}></div>
          <div className="absolute right-16 top-3/5 w-1.5 h-1.5 bg-fuchsia-400 rounded-full animate-pulse" style={{animationDelay: '0.3s', animationDuration: '5.2s'}}></div>
          <div className="absolute right-8 top-4/5 w-2.5 h-2.5 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '2.5s', animationDuration: '3.3s'}}></div>
        </div>

        {/* Gradient Orbs */}
        <div className={`absolute transition-opacity duration-1000 ${isGameSection ? 'opacity-20' : 'opacity-5'}`}>
          <div className="absolute left-0 top-1/4 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-xl animate-pulse" style={{animationDuration: '6s'}}></div>
          <div className="absolute right-0 top-2/3 w-40 h-40 bg-gradient-to-l from-pink-400 to-orange-400 rounded-full blur-xl animate-pulse" style={{animationDelay: '3s', animationDuration: '8s'}}></div>
          <div className="absolute left-0 bottom-1/4 w-24 h-24 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full blur-xl animate-pulse" style={{animationDelay: '1.5s', animationDuration: '7s'}}></div>
          <div className="absolute right-0 top-1/6 w-36 h-36 bg-gradient-to-l from-violet-400 to-indigo-400 rounded-full blur-xl animate-pulse" style={{animationDelay: '4s', animationDuration: '9s'}}></div>
        </div>

        {/* Floating Lines */}
        <div className={`absolute transition-opacity duration-1000 ${isGameSection ? 'opacity-15' : 'opacity-8'}`}>
          <div className="absolute left-2 top-1/3 w-px h-16 bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-pulse" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
          <div className="absolute right-2 top-1/2 w-px h-20 bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-pulse" style={{animationDelay: '2s', animationDuration: '5s'}}></div>
          <div className="absolute left-4 bottom-1/3 w-px h-12 bg-gradient-to-b from-transparent via-pink-400 to-transparent animate-pulse" style={{animationDelay: '0.5s', animationDuration: '3.5s'}}></div>
          <div className="absolute right-4 bottom-1/4 w-px h-18 bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-pulse" style={{animationDelay: '3s', animationDuration: '6s'}}></div>
        </div>

        {/* Moving Dots Trail */}
        <div className={`absolute transition-opacity duration-1000 ${isGameSection ? 'opacity-25' : 'opacity-12'}`}>
          <div className="absolute left-0 top-1/2 w-full h-px">
            <div className="w-2 h-2 bg-blue-400 rounded-full absolute animate-pulse" style={{
              left: '2%',
              animationDelay: '0s',
              animationDuration: '8s'
            }}></div>
            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full absolute animate-pulse" style={{
              left: '4%',
              animationDelay: '0.5s',
              animationDuration: '8s'
            }}></div>
            <div className="w-1 h-1 bg-pink-400 rounded-full absolute animate-pulse" style={{
              left: '6%',
              animationDelay: '1s',
              animationDuration: '8s'
            }}></div>
          </div>
          
          <div className="absolute right-0 top-1/3 w-full h-px">
            <div className="w-2 h-2 bg-cyan-400 rounded-full absolute animate-pulse" style={{
              right: '2%',
              animationDelay: '2s',
              animationDuration: '7s'
            }}></div>
            <div className="w-1.5 h-1.5 bg-teal-400 rounded-full absolute animate-pulse" style={{
              right: '4%',
              animationDelay: '2.5s',
              animationDuration: '7s'
            }}></div>
            <div className="w-1 h-1 bg-indigo-400 rounded-full absolute animate-pulse" style={{
              right: '6%',
              animationDelay: '3s',
              animationDuration: '7s'
            }}></div>
          </div>
        </div>
      </div>
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
            <Image
              src="/mountains-cut.jpg"
              alt="Juan Vera profile picture"
              width={200}
              height={200}
              className="w-48 h-48 object-cover rounded-full flex-shrink-0"
              preload
            />
            <div className="text-center flex-1">
              <h1 className="text-4xl md:text-6xl font-light mb-8 leading-tight">
                Hello, I&apos;m Juan Vera, a{" "}
                <span className="font-medium">Full Stack Engineer</span>{" "}
                with {yearsOfExperience} years of experience
              </h1>
            </div>
          </div>

          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl md:max-w-none text-center mx-auto">
            I am ready to bring your idea to life with full-stack expertise and a focus on 
            user-centered design. Let&apos;s build something amazing together.
          </p>

          <div className="flex justify-center mb-16">
            <Link
              href="https://www.linkedin.com/in/juan-vera/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors mr-6"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </Link>
            <Link
              href="https://github.com/juanfrvera"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors mr-6"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </Link>
            <Link
              href="mailto:juanfrvera.work@gmail.com"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819l6.545 4.91 6.545-4.91h3.819A1.636 1.636 0 0 1 24 5.457z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Projects Summary */}
      <section id="featured-projects" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-medium mb-12 text-center">Featured Projects</h2>
          <div className="mb-8 grid gap-8 md:grid-cols-2">
            {featuredProjectDetails.map((project) => (
              <Link
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >
                <h3 className="mb-4 text-2xl font-medium transition-colors group-hover:text-blue-600">{project.name}</h3>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={720}
                  loading="eager"
                  className="mb-4 aspect-video w-full rounded-lg object-cover"
                />
                <p className="mb-2 text-sm font-medium text-gray-600">{project.stack.join(" · ")}</p>
                <p className="text-gray-600">{project.summary}</p>
              </Link>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-8">

            {/* Orilla Arquitectura Project */}
            <Link
              href="https://orillaarquitectura.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer block"
            >
              <h3 className="text-2xl font-medium mb-4 p-6 pb-0 group-hover:text-blue-600 transition-colors">Orilla Arquitectura</h3>
              <div className="mb-4 px-6">
                <Image
                  src="/orilla.jpg"
                  alt="Orilla Arquitectura website screenshot"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-lg group-hover:opacity-90 transition-opacity"
                />
              </div>
              <div className="px-6 pb-6">
                <p className="text-gray-600 mb-2">Next.js and Google Cloud Platform</p>
                <p className="text-gray-600">Professional architecture firm website with admin-managed content</p>
              </div>
            </Link>

            {/* Finances Project */}
            <Link
              href={financesProject.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer block"
            >
              <h3 className="text-2xl font-medium mb-4 p-6 pb-0 group-hover:text-blue-600 transition-colors">Finances</h3>
              <div className="mb-4 px-6">
                <Image
                  src={financesProject.image}
                  alt={financesProject.imageAlt}
                  width={1056}
                  height={594}
                  className="h-64 w-full rounded-lg bg-neutral-950 object-contain transition-opacity group-hover:opacity-90"
                />
              </div>
              <div className="px-6 pb-6">
                <p className="mb-2 text-sm font-medium text-gray-600">{financesProject.stack.join(" · ")}</p>
                <p className="text-gray-600">{financesProject.summary}</p>
              </div>
            </Link>

            {/* Encarga Project */}
            <Link
              href="https://encargarpedido.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer block"
            >
              <h3 className="text-2xl font-medium mb-4 p-6 pb-0 group-hover:text-blue-600 transition-colors">Encarga</h3>
              <div className="mb-4 px-6">
                <Image
                  src="/encarga.webp"
                  alt="Encarga app screenshot"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-lg group-hover:opacity-90 transition-opacity"
                />
              </div>
              <div className="px-6 pb-6 space-y-1 text-gray-600">
                <p>Create your shop</p>
                <p>Let your clients order</p>
                <p>Receive automatic messages</p>
              </div>
            </Link>

          </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="technical-skills" className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-medium mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">Frontend</h3>
              <p className="text-gray-600">
                Angular, Vue, React, Next.js, Ionic, JavaScript, TypeScript, Tailwind CSS, Sass, Quasar,
                single-spa (micro frontends), Material UI, Radix UI, TanStack Query, Recharts, Zustand, Lexical, service workers
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">Backend &amp; Integrations</h3>
              <p className="text-gray-600">
                Node.js, .NET, TypeScript, C#, NestJS, TypeORM, Next.js, Mongoose, Serverless Framework, Zod,
                Auth.js (NextAuth.js), WebAuthn passkeys, Mercado Pago, WhatsApp integration, Brevo, Web Push
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">Databases &amp; Search</h3>
              <p className="text-gray-600">
                MongoDB, SQL Server, PostgreSQL, MySQL, Oracle, Neon, Cloud Firestore, DynamoDB, Elasticsearch
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">DevOps</h3>
              <p className="text-gray-600">
                AWS, AWS Lambda, AWS CDK, Amazon Cognito, Amazon CloudFront, AWS WAF, Google Cloud, Cloud Run,
                Google Cloud Storage, DigitalOcean, GitHub Actions, Docker, Firebase, Nx
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">Testing</h3>
              <p className="text-gray-600">
                End-to-end, unit, and integration testing with Cypress, Jest, Vitest, React Testing Library, Mocha, Chai, and Sinon
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-gray-900">Tools</h3>
              <p className="text-gray-600">Git, Jira, Linear, Figma, Confluence, Postman, Storybook</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="professional-experience" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-medium mb-12 text-center">Professional Experience</h2>
          <div className="space-y-8">

            {/* New Project Media */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900">Senior Full Stack Developer</h3>
                  <p className="text-lg text-blue-600">New Project Media</p>
                </div>
                <span className="text-gray-600 mt-2 md:mt-0">December 2025 - Present</span>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>• Migrated legacy Vue pages to React micro frontends, updating Elasticsearch-backed APIs and rolling out the new pages to production</li>
                <li>• Built a rich-text glossary editor with drag-and-drop ordering and regional content so teams could update in-app help without redeploying</li>
                <li>• Delivered data center features including linked project pipelines with access-based filtering, external notes, date range filters, and global search</li>
                <li>• Addressed security review findings by sanitizing rendered HTML, keeping internal data out of production builds, and resolving dozens of dependency alerts, including 20 rated critical</li>
                <li>• Improved developer tooling with environment validation, shared data fetching, and reusable AI assistant skills. Merged 250+ pull requests and reviewed 70+</li>
              </ul>
            </div>

            {/* Intelepeer */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900">Senior Full Stack Developer</h3>
                  <p className="text-lg text-blue-600">Intelepeer</p>
                </div>
                <span className="text-gray-600 mt-2 md:mt-0">April 2022 - November 2025</span>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>• Developed contact center automation web applications</li>
                <li>• Implemented math-heavy features to extend core graphics engine capabilities</li>
                <li>• Improved UX with features like lasso selection, zoom, canvas auto-scaling, and sheet resize</li>
                <li>• Delivered fast-paced MVPs in collaboration with product managers</li>
                <li>• Created internal tools to improve development speed and code readability</li>
              </ul>
            </div>

            {/* Blaise */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900">Full Stack Developer & Project Manager</h3>
                  <p className="text-lg text-blue-600">Blaise</p>
                </div>
                <span className="text-gray-600 mt-2 md:mt-0">December 2020 - March 2022</span>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>• Managed client communications, requirements gathering, and budget estimations</li>
                <li>• Developed multiple applications: discount coupons, e-commerce platforms, body sensor integrations</li>
                <li>• Enhanced security by implementing JSON Web Tokens for user authentication</li>
                <li>• Applied Clean Architecture patterns to improve development experience</li>
                <li>• Led development teams by assigning tasks based on individual strengths</li>
              </ul>
            </div>

            {/* ITsynch */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900">Full Stack Developer</h3>
                  <p className="text-lg text-blue-600">ITsynch</p>
                </div>
                <span className="text-gray-600 mt-2 md:mt-0">January 2020 - November 2020</span>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>• Built cruiser maintenance applications</li>
                <li>• Implemented multi-language support based on user region and preferences</li>
                <li>• Enabled user customization for landing pages and dashboards</li>
              </ul>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Detailed Projects Section with Navigation */}
      <section id="all-projects-section" className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-medium mb-12 text-center">All Projects</h2>

          <div className="flex gap-8">
            {/* Main Content */}
            <div className="min-w-0 flex-1 lg:pr-72">

              {featuredProjectDetails.map((project) => (
                <article key={project.id} id={project.id} className="mb-16 rounded-lg bg-white p-6 shadow-sm sm:p-8">
                  <h3 className="mb-4 text-3xl font-medium">{project.name}</h3>
                  <ul className="mb-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                    {project.stack.map((technology) => (
                      <li key={technology} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">{technology}</li>
                    ))}
                  </ul>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Image
                      src={project.detailImage?.src ?? project.image}
                      alt={project.detailImage?.alt ?? project.imageAlt}
                      width={1280}
                      height={720}
                      className="aspect-video w-full rounded-lg object-cover"
                    />
                    <div>
                      <p className="mb-4 text-gray-600">{project.description}</p>
                      <ul className="mb-5 list-disc space-y-2 pl-5 text-gray-600">
                        {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                      <Link
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                      >
                        Visit {project.name}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

              {/* Orilla Arquitectura Detailed */}
              <div id="orilla-arquitectura" className="mb-16 bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-8">
                  <h3 className="text-3xl font-medium mb-4">Orilla Arquitectura</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Next.js</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Google Cloud</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">TypeScript</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <Image
                        src="/orilla.jpg"
                        alt="Orilla Arquitectura website screenshot"
                        width={600}
                        height={400}
                        className="w-full h-64 object-cover rounded-lg mb-4"
                      />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-4">
                        Professional architecture firm website built with Next.js and deployed on Google Cloud Platform. 
                        Features a dynamic content management system allowing admin users to update project information, 
                        portfolios, and company details through a secure admin interface.
                      </p>
                      <h4 className="font-medium mb-2">Key Features:</h4>
                      <ul className="text-gray-600 space-y-1 mb-4">
                        <li>• Database-driven content management</li>
                        <li>• Admin panel for content updates</li>
                        <li>• Responsive design for all devices</li>
                        <li>• SEO-optimized architecture portfolio</li>
                        <li>• Automated deployment with GitHub Actions</li>
                        <li>• Professional project showcase</li>
                      </ul>
                      <div className="flex gap-4">
                        <Link
                          href="https://orillaarquitectura.com.ar"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <span className="mr-2">Visit Website</span>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <article id="finances" className="relative mb-16 rounded-lg bg-white p-6 shadow-sm sm:p-8">
                <span id="finances-next" className="absolute top-0" aria-hidden="true" />
                <h3 className="mb-4 text-3xl font-medium">Finances</h3>
                <ul className="mb-6 flex flex-wrap gap-2" aria-label="Finances technologies">
                  {financesProject.stack.map((technology) => (
                    <li key={technology} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">{technology}</li>
                  ))}
                </ul>

                <div className="grid gap-6 md:grid-cols-2">
                  <figure>
                    <Image
                      src={financesProject.image}
                      alt={financesProject.imageAlt}
                      width={1056}
                      height={594}
                      className="h-auto w-full rounded-lg border border-gray-200"
                    />
                    <figcaption className="mt-2 text-sm text-gray-600">Dashboard shown with sample data.</figcaption>
                  </figure>
                  <div>
                    <p className="mb-4 text-gray-600">
                      Finances brings account balances, investment performance, debts, and service payments into a single dashboard that can be installed on desktop or mobile.
                    </p>
                    <ul className="mb-5 list-disc space-y-2 pl-5 text-gray-600">
                      <li>Track balances across currencies, with historical exchange rates and interactive charts.</li>
                      <li>Follow debt balances and partial payments, and share payment histories.</li>
                      <li>Log billable hours, schedule recurring payments, and receive web push reminders.</li>
                    </ul>
                    <Link
                      href={financesProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                    >
                      Open Finances
                    </Link>
                  </div>
                </div>

                <details className="mt-6 rounded-lg bg-gray-50 p-4 sm:p-6">
                  <summary className="cursor-pointer font-medium text-gray-900">Technical details</summary>
                  <div className="mt-4 grid gap-6 md:grid-cols-2">
                    <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600">
                      <li>Next.js App Router loads dashboard data on the server. React 19, Tailwind CSS, and Recharts power the interface.</li>
                      <li>Firestore stores financial records, and GitHub Actions deploys the container to Google Cloud Run.</li>
                      <li>WebAuthn passkeys provide an alternative to password sign-in. A service worker supports installation and push notifications.</li>
                    </ul>
                    <Image
                      src="/finances-sign-in.webp"
                      alt="Live Finances sign-in screen with a passkey option"
                      width={610}
                      height={510}
                      className="h-auto w-full rounded-lg border border-gray-200"
                    />
                  </div>
                </details>
              </article>

              {/* Encarga Detailed */}
              <div id="encarga" className="mb-16 bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-8">
                  <h3 className="text-3xl font-medium mb-4">Encarga</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Vue.js</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Node.js</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Firebase</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <Image
                        src="/encarga.webp"
                        alt="Encarga app screenshot"
                        width={600}
                        height={400}
                        className="w-full h-64 object-cover rounded-lg mb-4"
                      />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-4">
                        A complete e-commerce solution for small businesses. Allows shop owners to create their
                        online presence, manage inventory, and receive orders with automatic notifications.
                      </p>
                      <h4 className="font-medium mb-2">Key Features:</h4>
                      <ul className="text-gray-600 space-y-1 mb-4">
                        <li>• Shop creation and customization</li>
                        <li>• Product catalog management</li>
                        <li>• Customer ordering system</li>
                        <li>• Automatic WhatsApp notifications</li>
                        <li>• Order tracking and management</li>
                      </ul>
                      <div className="flex gap-4">
                        <Link
                          href="https://encargarpedido.web.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <span className="mr-2">Live Demo</span>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mini-order Detailed */}
              <div id="mini-order" className="mb-16 bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-8">
                  <h3 className="text-3xl font-medium mb-4">Mini-order</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Vue.js</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Node.js</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Express</span>
                  </div>

                  <p className="text-gray-600 mb-4">
                    A lightweight ordering system designed for small businesses and restaurants.
                    Simple setup with minimal configuration required to get started.
                  </p>
                  <h4 className="font-medium mb-2">Features:</h4>
                  <ul className="text-gray-600 space-y-1 mb-4">
                    <li>• Simple product management</li>
                    <li>• Quick order processing</li>
                    <li>• Minimal setup requirements</li>
                    <li>• Mobile-friendly interface</li>
                    <li>• Basic analytics and reporting</li>
                  </ul>
                  <div className="flex gap-4">
                    <Link
                      href="https://github.com/juanfrvera/mini-order"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                    >
                      <span className="mr-2">View Code</span>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* AWS Lambda Proxy Detailed */}
              <div id="aws-lambda-proxy" className="mb-16 bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-8">
                  <h3 className="text-3xl font-medium mb-4">AWS Lambda Proxy</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">AWS Lambda</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Node.js</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">TypeScript</span>
                  </div>

                  <p className="text-gray-600 mb-4">
                    A serverless proxy solution using AWS Lambda for handling API requests,
                    CORS management, and request/response transformation.
                  </p>
                  <h4 className="font-medium mb-2">Features:</h4>
                  <ul className="text-gray-600 space-y-1 mb-4">
                    <li>• Serverless architecture</li>
                    <li>• CORS handling</li>
                    <li>• Request transformation</li>
                    <li>• Cost-effective scaling</li>
                    <li>• Easy deployment</li>
                  </ul>
                  <div className="flex gap-4">
                    <Link
                      href="https://github.com/juanfrvera/aws-lambda-proxy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                    >
                      <span className="mr-2">View Code</span>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Game Projects Section */}
              <div id="games-section" className="mb-16">
                <div className="text-center mb-12">
                  <h3 className={`text-4xl font-bold mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                    }`}>
                    Game Development
                  </h3>
                  <p className={`text-lg transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                    }`}>
                    A browser arcade and indie games developed with the Unlucky Dwarf team
                  </p>
                </div>

                <article id="unlucky-arcade" aria-labelledby="unlucky-arcade-title" className={`mb-16 rounded-lg p-6 shadow-sm transition-colors duration-1000 sm:p-8 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'}`}>
                  <h4 id="unlucky-arcade-title" className={`mb-4 text-3xl font-medium transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'}`}>
                    Unlucky Arcade
                  </h4>
                  <ul aria-label="Unlucky Arcade technologies" className="mb-6 flex flex-wrap gap-2">
                    {['JavaScript', 'Node.js', 'Cloud Run', 'Firestore', 'Cloud Storage'].map((technology) => (
                      <li key={technology} className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-900">{technology}</li>
                    ))}
                  </ul>

                  <div className={`transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'}`}>
                    <p className="mb-6">
                      A shared arcade where indie developers publish browser games and players discover and launch them from one library.
                    </p>
                    <div className="mb-6 grid gap-4 sm:grid-cols-2">
                      <figure>
                        <Image
                          src="/unlucky-arcade-home.webp"
                          alt="Unlucky Arcade homepage featuring the fantasy game Sombreros Mágicos"
                          width={1216}
                          height={684}
                          className="h-auto w-full rounded-lg"
                        />
                        <figcaption className="mt-2 text-sm">Arcade homepage featuring Sombreros Mágicos by Pandas</figcaption>
                      </figure>
                      <figure>
                        <Image
                          src="/unlucky-arcade-tv.webp"
                          alt="Unlucky Arcade TV game picker with Hex Relay, Neon Rally, and Orbit Dash"
                          width={1216}
                          height={684}
                          className="h-auto w-full rounded-lg"
                        />
                        <figcaption className="mt-2 text-sm">TV game picker</figcaption>
                      </figure>
                    </div>
                    <ul className="mb-6 list-disc space-y-2 pl-5">
                      <li>Pair phones as controllers with a QR code over local Wi-Fi using the desktop companion.</li>
                      <li>Play compatible games on a TV with Google Cast.</li>
                      <li>Publish releases from the command line and manage listings in the developer portal.</li>
                      <li>Integrate controller input and account-based cloud saves with the Arcade SDKs.</li>
                    </ul>
                  </div>

                  <Link
                    href="https://unluckydwarf.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-purple-700 px-4 py-2 text-white transition-colors hover:bg-purple-800"
                  >
                    Visit Unlucky Arcade
                    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 9.414V17h2V5H7v2z" />
                    </svg>
                  </Link>
                </article>

                {/* Hard Roots */}
                <div id="hard-roots" className={`mb-16 rounded-lg shadow-sm overflow-hidden transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                  }`}>
                  <div className="p-8">
                    <h3 className={`text-3xl font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Hard Roots</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Unity</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">C#</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Indie Game</span>
                    </div>

                    <p className={`mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      An adventure game exploring deep underground roots and nature&apos;s mysteries.
                      Navigate through challenging environments while uncovering the secrets beneath the earth.
                    </p>
                    <h4 className={`font-medium mb-2 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Key Features:</h4>
                    <ul className={`space-y-1 mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      <li>• Exploration-based gameplay</li>
                      <li>• Environmental storytelling</li>
                      <li>• Unique underground setting</li>
                      <li>• Puzzle-solving mechanics</li>
                    </ul>
                    <div className="flex gap-4">
                      <Link
                        href="https://unlucky-dwarf.web.app/games/hardRoots.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <span className="mr-2">View Game</span>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Karts */}
                <div id="karts" className={`mb-16 rounded-lg shadow-sm overflow-hidden transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                  }`}>
                  <div className="p-8">
                    <h3 className={`text-3xl font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Karts</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Unity</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">C#</span>
                      <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Racing</span>
                    </div>

                    <p className={`mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      High-speed kart racing game with dynamic tracks and competitive gameplay.
                      Experience thrilling races with customizable karts and challenging opponents.
                    </p>
                    <h4 className={`font-medium mb-2 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Key Features:</h4>
                    <ul className={`space-y-1 mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      <li>• Fast-paced racing mechanics</li>
                      <li>• Multiple track layouts</li>
                      <li>• Kart customization</li>
                      <li>• Competitive AI opponents</li>
                    </ul>
                    <div className="flex gap-4">
                      <Link
                        href="https://unlucky-dwarf.web.app/games/karts.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <span className="mr-2">View Game</span>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* RPG */}
                <div id="rpg" className={`mb-16 rounded-lg shadow-sm overflow-hidden transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                  }`}>
                  <div className="p-8">
                    <h3 className={`text-3xl font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>RPG</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">Unity</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">C#</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">Role Playing</span>
                    </div>

                    <p className={`mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      Classic role-playing game with character progression, quests, and immersive storytelling.
                      Build your character, explore vast worlds, and engage in strategic combat.
                    </p>
                    <h4 className={`font-medium mb-2 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Key Features:</h4>
                    <ul className={`space-y-1 mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      <li>• Character progression system</li>
                      <li>• Quest-driven narrative</li>
                      <li>• Strategic turn-based combat</li>
                      <li>• Expansive world exploration</li>
                    </ul>
                    <div className="flex gap-4">
                      <Link
                        href="https://unlucky-dwarf.web.app/games/rpg.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        <span className="mr-2">View Game</span>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Tenis */}
                <div id="tenis" className={`mb-16 rounded-lg shadow-sm overflow-hidden transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                  }`}>
                  <div className="p-8">
                    <h3 className={`text-3xl font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Tenis</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Unity</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">C#</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Sports</span>
                    </div>

                    <p className={`mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      Realistic tennis simulation with accurate physics and competitive gameplay.
                      Master your serves, volleys, and court positioning in this engaging sports game.
                    </p>
                    <h4 className={`font-medium mb-2 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Key Features:</h4>
                    <ul className={`space-y-1 mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      <li>• Realistic tennis physics</li>
                      <li>• Multiple court surfaces</li>
                      <li>• Tournament progression</li>
                      <li>• Skill-based gameplay</li>
                    </ul>
                    <div className="flex gap-4">
                      <Link
                        href="https://unlucky-dwarf.web.app/games/tenis.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <span className="mr-2">View Game</span>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Nightmare 2.5D */}
                <div id="nightmare-2d" className={`mb-16 rounded-lg shadow-sm overflow-hidden transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                  }`}>
                  <div className="p-8">
                    <h3 className={`text-3xl font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Nightmare 2.5D</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Unity</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">C#</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">Horror</span>
                    </div>

                    <p className={`mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      Atmospheric horror game with 2.5D perspective delivering psychological thrills.
                      Navigate through haunting environments while uncovering the mysteries of your nightmares.
                    </p>
                    <h4 className={`font-medium mb-2 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                      }`}>Key Features:</h4>
                    <ul className={`space-y-1 mb-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-200' : 'text-gray-600'
                      }`}>
                      <li>• Atmospheric 2.5D graphics</li>
                      <li>• Psychological horror elements</li>
                      <li>• Immersive sound design</li>
                      <li>• Mystery-driven narrative</li>
                    </ul>
                    <div className="flex gap-4">
                      <Link
                        href="https://unlucky-dwarf.web.app/games/nightmare.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <span className="mr-2">View Game</span>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 7h8.586L5.293 17.293l1.414 1.414L17 8.414V17h2V5H7v2z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Navigation Sidebar */}
            <div 
              className={`hidden lg:block w-64 fixed right-[max(2rem,calc((100vw-80rem)/2+1rem))] overflow-y-auto rounded-lg transition-all duration-300 ${
                isInProjectsSection ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
              }`}
              style={{ top: `${sidebarTop}px`, maxHeight: `calc(100dvh - ${sidebarTop + 32}px)` }}
            >
              <div className={`rounded-lg shadow-sm p-6 transition-colors duration-1000 ${isGameSection ? 'bg-gray-800/80 backdrop-blur-sm' : 'bg-white'
                }`}>
                <h4 className={`font-medium mb-4 transition-colors duration-1000 ${isGameSection ? 'text-white' : 'text-gray-900'
                  }`}>Projects</h4>
                <nav className="space-y-3">
                  {[
                    ...featuredProjectDetails,
                    { id: 'orilla-arquitectura', name: 'Orilla Arquitectura', color: 'bg-indigo-500', category: 'web' },
                    { id: 'finances', name: 'Finances', color: 'bg-blue-500', category: 'web' },
                    { id: 'encarga', name: 'Encarga', color: 'bg-red-500', category: 'web' },
                    { id: 'mini-order', name: 'Mini-order', color: 'bg-green-500', category: 'web' },
                    { id: 'aws-lambda-proxy', name: 'AWS Lambda Proxy', color: 'bg-orange-500', category: 'web' },
                    { id: 'unlucky-arcade', name: 'Unlucky Arcade', color: 'bg-violet-500', category: 'game' },
                    { id: 'hard-roots', name: 'Hard Roots', color: 'bg-green-600', category: 'game' },
                    { id: 'karts', name: 'Karts', color: 'bg-blue-600', category: 'game' },
                    { id: 'rpg', name: 'RPG', color: 'bg-indigo-600', category: 'game' },
                    { id: 'tenis', name: 'Tenis', color: 'bg-green-600', category: 'game' },
                    { id: 'nightmare-2d', name: 'Nightmare 2.5D', color: 'bg-red-600', category: 'game' }
                  ].map((project) => (
                    <div key={project.id}>
                      {project.id === 'unlucky-arcade' && (
                        <div className={`text-xs font-medium mb-2 mt-4 transition-colors duration-1000 ${isGameSection ? 'text-purple-300' : 'text-gray-500'
                          }`}>
                          GAMES
                        </div>
                      )}
                      <button
                        onClick={() => scrollToProject(project.id)}
                        className={`flex items-center w-full text-left p-3 rounded-lg transition-all ${activeProject === project.id
                          ? (isGameSection ? 'bg-purple-800/50 shadow-sm' : 'bg-gray-100 shadow-sm')
                          : (isGameSection ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50')
                          }`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full mr-3 ${project.color} ${activeProject === project.id ? 'ring-2 ring-offset-2 ring-gray-300' : ''
                            }`}
                        />
                        <span className={`transition-colors duration-1000 ${activeProject === project.id
                          ? (isGameSection ? 'font-medium text-white' : 'font-medium text-gray-900')
                          : (isGameSection ? 'text-purple-200' : 'text-gray-600')
                          }`}>
                          {project.name}
                        </span>
                      </button>
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education-section" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-medium mb-12 text-center">Education</h2>
            <div className="space-y-8">

              {/* Information Systems Engineer */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900">Information Systems Engineer</h3>
                    <p className="text-lg text-blue-600">Universidad Tecnológica Nacional, Argentina</p>
                  </div>
                  <span className="text-gray-600 mt-2 md:mt-0">2016 - 2021</span>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Graduated with a degree in Information Systems Engineering</li>
                  <li>• Comprehensive curriculum covering software development, systems analysis, and project management</li>
                  <li>• Specialized in modern programming languages, databases, and software architecture</li>
                  <li>• Completed advanced coursework in web technologies, mobile development, and cloud computing</li>
                  <li>• Advanced networking protocols, security concepts, and encryption techniques</li>
                  <li>• Extensive mathematics including derivatives, integrals, mathematical analysis, and algebra</li>
                  <li>• Operations research and optimization techniques for function optimization</li>
                  <li>• Database design and normalization principles for efficient data management</li>
                </ul>
              </div>

              {/* Computer Technician */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900">Computer Technician</h3>
                    <p className="text-lg text-blue-600">Technical High School</p>
                  </div>
                  <span className="text-gray-600 mt-2 md:mt-0">2009 - 2015</span>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Graduated as a Computer Technician with a strong foundation in technology</li>
                  <li>• Learned programming basics including logic, algorithms, and problem-solving</li>
                  <li>• Extensive training in computer hardware, assembly, and troubleshooting</li>
                  <li>• Early exposure to networking, databases, and system administration</li>
                  <li>• Built solid foundation that led to pursuing university-level computer science education</li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-medium mb-8">Contact me!</h2>
            <p className="text-lg text-gray-600 mb-12">
              Let&apos;s connect and discuss opportunities to work together
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              <Link
                href="mailto:juanfrvera.work@gmail.com"
                className="group flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819l6.545 4.91 6.545-4.91h3.819A1.636 1.636 0 0 1 24 5.457z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Email</h3>
                <p className="text-blue-600 group-hover:text-blue-700 transition-colors">juanfrvera.work@gmail.com</p>
              </Link>

              <Link
                href="https://www.linkedin.com/in/juan-vera/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">LinkedIn</h3>
                <p className="text-blue-600 group-hover:text-blue-700 transition-colors">Connect with me</p>
              </Link>

              <a
                href="/juan-vera-cv.pdf"
                download="Juan-Vera-CV.pdf"
                className="group flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                  <svg aria-hidden="true" className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M12 11v7m-3-3 3 3 3-3" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Get my CV</h3>
                <p className="text-blue-600 group-hover:text-blue-700 transition-colors">PDF download</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
