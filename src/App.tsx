/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Code2, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Stethoscope, 
  Scale, 
  Video, 
  Handshake,
  ChevronDown,
  ChevronRight,
  Plus,
  Minus,
  Zap,
  Target,
  Lightbulb,
  DollarSign
} from 'lucide-react';

// --- Components ---

const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <motion.div 
    className={`${className} relative cursor-pointer`}
    whileHover="hover"
    whileTap="tap"
    initial="initial"
  >
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Background Glow Ring */}
      <motion.circle
        cx="50" cy="50" r="45"
        stroke="url(#logo-grad)"
        strokeWidth="1"
        strokeDasharray="10 5"
        variants={{
          initial: { opacity: 0.2, rotate: 0 },
          hover: { opacity: 0.6, rotate: 180, transition: { duration: 2, repeat: Infinity, ease: "linear" } }
        }}
      />

      {/* Guiding Star / Guide */}
      <motion.path 
        d="M50 10 L58 42 L90 50 L58 58 L50 90 L42 58 L10 50 L42 42 Z" 
        fill="url(#logo-grad)" 
        filter="url(#glow)"
        variants={{
          initial: { scale: 1, rotate: 0 },
          hover: { 
            scale: 1.1, 
            rotate: 90,
            transition: { type: "spring", stiffness: 300, damping: 15 }
          },
          tap: { scale: 0.9 }
        }}
      />

      {/* Rising Arrow / Sales */}
      <motion.path 
        d="M25 75 L50 50 L75 25 M75 25 H55 M75 25 V45" 
        stroke="white" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        filter="url(#glow)"
        variants={{
          initial: { pathLength: 1, opacity: 1, y: 0 },
          hover: { 
            y: -5,
            x: 5,
            transition: { duration: 0.3, repeat: Infinity, repeatType: "reverse" }
          }
        }}
      />
    </svg>
    
    {/* Interactive Pulse Effect */}
    <motion.div
      className="absolute inset-0 bg-accent-blue/20 rounded-full -z-10 blur-xl"
      variants={{
        initial: { scale: 0.8, opacity: 0 },
        hover: { scale: 1.5, opacity: 0.3 }
      }}
    />
  </motion.div>
);

const PageLoader = () => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing...");

  const statuses = [
    "Initializing...",
    "Analyzing Market...",
    "Optimizing Sales...",
    "Building Confidence...",
    "Ready to Close!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const statusIndex = Math.min(
      Math.floor((progress / 100) * statuses.length),
      statuses.length - 1
    );
    setStatus(statuses[statusIndex]);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/20 rounded-full blur-[120px]" 
        />
      </div>

      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Logo className="w-32 h-32 mb-12" />
        </motion.div>

        <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative mb-6">
          <motion.div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-green"
            style={{ width: `${progress}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-sm font-mono text-white/40 tracking-widest uppercase"
          >
            {status}
          </motion.div>
        </AnimatePresence>

        <motion.div 
          className="mt-4 text-4xl font-display font-bold text-white/20"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {progress}%
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end opacity-20">
        <div className="text-[10px] font-mono space-y-1">
          <div>SYSTEM_STATUS: OPTIMAL</div>
          <div>SALES_ENGINE: ACTIVE</div>
          <div>GUIDE_MODE: ENABLED</div>
        </div>
        <div className="text-[10px] font-mono text-right">
          <div>© 2026 SALES GUIDE</div>
          <div>VERSION 2.4.0_STABLE</div>
        </div>
      </div>
    </motion.div>
  );
};

const BrandName = ({ className = "" }: { className?: string }) => (
  <motion.span 
    className={`font-display font-light tracking-[0.3em] uppercase cursor-default group flex items-center ${className}`}
    whileHover="hover"
  >
    {Array.from("Sales Guide").map((char, i) => (
      <motion.span
        key={i}
        variants={{
          hover: { 
            y: -2,
            color: i < 5 ? "#2563EB" : "#a855f7", // Blue for Sales, Purple for Guide
            transition: { duration: 0.2, delay: i * 0.02 }
          }
        }}
        className={char === " " ? "mr-4" : ""}
      >
        {char}
      </motion.span>
    ))}
  </motion.span>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4">
    <div className="flex items-center gap-3">
      <Logo className="w-10 h-10" />
      <BrandName className="text-lg" />
    </div>
  </nav>
);

const StaggerContainer = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-100px" }}
    variants={{
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: delay,
        }
      }
    }}
    className={className}
  >
    {children}
  </motion.div>
);

const Reveal = ({ children, className = "", direction = "up", delay = 0 }: { children: React.ReactNode, className?: string, direction?: "up" | "down" | "left" | "right", delay?: number, key?: any }) => {
  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 }
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...directions[direction] },
        show: { 
          opacity: 1, 
          x: 0, 
          y: 0,
          transition: {
            duration: 0.8,
            delay,
            ease: [0.21, 0.47, 0.32, 0.98]
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ParallaxElement = ({ children = null, className = "", offset = 50 }: { children?: React.ReactNode, className?: string, offset?: number }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

const SectionHeading = ({ children, subtitle, accent = "blue" }: { children: React.ReactNode, subtitle?: string, accent?: "blue" | "green" | "purple" }) => {
  const accentColor = {
    blue: "text-accent-blue",
    green: "text-accent-green",
    purple: "text-accent-purple"
  }[accent];

  const text = typeof children === 'string' ? children : '';

  return (
    <div className="mb-20 text-center relative">
      <div className="inline-block">
        <motion.h2 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
        >
          {text ? text.split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { delay: i * 0.03 } }
              }}
            >
              {char}
            </motion.span>
          )) : children}
        </motion.h2>
        
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1, ease: "circOut" }}
          className={`h-1.5 w-full rounded-full bg-current opacity-50 ${accentColor}`}
        />
      </div>

      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-white/50 max-w-2xl mx-auto text-lg mt-8 font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

const Card = ({ children, className = "", delay = 0, accent = "blue", ...props }: { children: React.ReactNode, className?: string, delay?: number, accent?: "blue" | "green" | "purple", [key: string]: any }) => {
  const glowColor = {
    blue: "group-hover:shadow-[0_0_40px_rgba(37,99,235,0.15)]",
    green: "group-hover:shadow-[0_0_40px_rgba(34,197,94,0.15)]",
    purple: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]"
  }[accent];

  return (
    <Reveal delay={delay}>
      <motion.div 
        whileHover={{ y: -10, scale: 1.02 }}
        className={`glass p-8 rounded-2xl transition-all duration-500 group relative ${glowColor} ${className}`}
        {...props}
      >
        {/* Subtle Inner Glow on View */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 0.5, 0] }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.5, duration: 2 }}
          className={`absolute inset-0 rounded-2xl pointer-events-none border border-white/10 blur-sm`}
        />
        {children}
      </motion.div>
    </Reveal>
  );
};

// --- Sections ---

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent-blue/30 bg-accent-blue/10 text-accent-blue text-sm font-medium tracking-wide"
        >
          TURN YOUR CODE INTO CLIENTS
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.2] tracking-tight max-w-4xl mx-auto"
        >
          Master Sales Skills for <span className="gradient-text">Software Developers / Engineers & Freelancers</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Learn how to pitch clients, communicate confidently, and close deals when selling software services.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 group">
            Start Learning Sales
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full glass font-bold text-lg hover:bg-white/10 transition-colors"
          >
            View Curriculum
          </button>
        </motion.div>
      </motion.div>

      {/* Animated Icons Flow */}
      <div className="mt-24 flex items-center gap-4 md:gap-12 opacity-50">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="flex flex-col items-center gap-2">
          <div className="p-4 rounded-2xl glass"><Code2 className="w-8 h-8 text-accent-blue" /></div>
          <span className="text-xs font-mono">CODE</span>
        </motion.div>
        <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}><ArrowRight className="w-6 h-6" /></motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 0.5 }} className="flex flex-col items-center gap-2">
          <div className="p-4 rounded-2xl glass"><MessageSquare className="w-8 h-8 text-accent-purple" /></div>
          <span className="text-xs font-mono">SALES</span>
        </motion.div>
        <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}><ArrowRight className="w-6 h-6" /></motion.div>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="flex flex-col items-center gap-2">
          <div className="p-4 rounded-2xl glass"><Users className="w-8 h-8 text-accent-green" /></div>
          <span className="text-xs font-mono">CLIENTS</span>
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    "How to talk to clients",
    "How to engage clients",
    "How to understand the problem",
    "How to pitch your service",
    "How to negotiate price",
    "How to close the deal"
  ];

  return (
    <section id="problem" className="py-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <ParallaxElement offset={100} className="absolute -top-20 -right-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -z-10" />
      
      <SectionHeading subtitle="You've mastered the code, but the conversation is where it gets tough.">
        The "Freeze" Problem
      </SectionHeading>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Card accent="purple" className="border-red-500/20">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-red-400">
            <XCircle className="w-6 h-6" />
            The Developer's Nightmare
          </h3>
          <p className="text-white/70 mb-6 leading-relaxed">
            You spend months learning React, Node, and AWS. You finally get a client reply. Your heart races. They ask: 
            <span className="block mt-4 p-4 bg-white/5 rounded-lg italic border-l-4 border-red-500">
              "How exactly will your solution help my business make more money?"
            </span>
          </p>
          <p className="text-white/70 font-medium">You freeze. You don't know what to say. The deal dies.</p>
          
          <StaggerContainer className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <Reveal key={i} direction="left" delay={i * 0.05}>
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {p}
                </div>
              </Reveal>
            ))}
          </StaggerContainer>
        </Card>

        <StaggerContainer className="space-y-8">
          <Reveal direction="right">
            <h3 className="text-3xl font-bold">The Transformation</h3>
          </Reveal>
          <div className="relative space-y-4">
            {[
              { label: "Learn Coding", color: "bg-white/10" },
              { label: "Start Freelancing", color: "bg-white/10" },
              { label: "Client Replies", color: "bg-red-500/20 text-red-400" },
              { label: "Confusion", color: "bg-red-500/40 text-red-400" },
              { label: "Learn Sales", color: "bg-accent-blue/40 text-accent-blue" },
              { label: "Confident Conversation", color: "bg-accent-green/40 text-accent-green" },
              { label: "Closed Deals", color: "bg-accent-green text-black font-bold" },
            ].map((step, i) => (
              <Reveal key={i} direction="right" delay={i * 0.1}>
                <div className={`p-4 rounded-xl flex items-center justify-between ${step.color}`}>
                  <span>{step.label}</span>
                  {i < 6 && <ChevronRight className="w-4 h-4 opacity-50" />}
                </div>
              </Reveal>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
};

const WhatIsSales = () => {
  return (
    <section className="py-24 px-6 bg-white/[0.02] relative overflow-hidden">
      <ParallaxElement offset={-60} className="absolute top-40 -left-20 w-80 h-80 bg-accent-green/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <SectionHeading accent="green" subtitle="It's not about being pushy. It's about being helpful.">
          What is Sales?
        </SectionHeading>

        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          <Card accent="green">
            <h3 className="text-xl font-bold mb-4 text-accent-green">Sales is Helping</h3>
            <p className="text-white/60 leading-relaxed">
              Real sales is identifying a problem and providing a solution that makes the client's life better. You aren't forcing a product; you are solving a puzzle.
            </p>
          </Card>
          <Card accent="purple">
            <h3 className="text-xl font-bold mb-4 text-accent-purple">Sales is Value</h3>
            <p className="text-white/60 leading-relaxed">
              Clients don't buy "code". They buy "results". They buy more time, more money, or fewer headaches.
            </p>
          </Card>
        </StaggerContainer>

        <Reveal direction="up" delay={0.4} className="mt-16 p-12 glass rounded-3xl text-center relative overflow-hidden">
          <ParallaxElement offset={30} className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-accent-green/5 -z-10" />
          <h3 className="text-2xl font-bold mb-12">The Success Loop</h3>
          <StaggerContainer className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <Reveal direction="up" className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
                <Target className="w-10 h-10 text-red-500" />
              </div>
              <span className="font-bold">Problem</span>
            </Reveal>
            <Reveal direction="right" className="hidden md:block">
              <ArrowRight className="w-8 h-8 opacity-30" />
            </Reveal>
            <Reveal direction="up" className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-accent-blue/20 flex items-center justify-center border border-accent-blue/30">
                <Lightbulb className="w-10 h-10 text-accent-blue" />
              </div>
              <span className="font-bold">Solution</span>
            </Reveal>
            <Reveal direction="right" className="hidden md:block">
              <ArrowRight className="w-8 h-8 opacity-30" />
            </Reveal>
            <Reveal direction="up" className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-accent-green/20 flex items-center justify-center border border-accent-green/30">
                <TrendingUp className="w-10 h-10 text-accent-green" />
              </div>
              <span className="font-bold">Success</span>
            </Reveal>
          </StaggerContainer>
        </Reveal>
      </div>
    </section>
  );
};

const WhySalesSection = () => {
  const benefits = [
    { title: "More Clients", icon: Users, color: "text-accent-blue" },
    { title: "Higher Payments", icon: DollarSign, color: "text-accent-green" },
    { title: "Better Confidence", icon: Zap, color: "text-accent-purple" },
    { title: "Strong Reputation", icon: ShieldCheck, color: "text-accent-blue" },
    { title: "Long-term Partnerships", icon: Handshake, color: "text-accent-green" }
  ];

  return (
    <section id="why" className="py-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <ParallaxElement offset={80} className="absolute bottom-0 right-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl -z-10" />
      
      <SectionHeading accent="purple" subtitle="The best developers are not always the highest paid.">
        Why Sales Matters
      </SectionHeading>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        <StaggerContainer className="space-y-6">
          <Reveal direction="left">
            <div className="p-6 glass rounded-2xl border-l-4 border-accent-blue">
              <h4 className="font-bold mb-2">Developer A (Tech-Focused)</h4>
              <p className="text-sm text-white/50">"I use React, Tailwind, and Supabase to build your app."</p>
              <div className="mt-4 h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: "30%" }} className="h-full bg-accent-blue" />
              </div>
              <span className="text-xs mt-2 block text-white/30">Client Interest: Low</span>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.2}>
            <div className="p-6 glass rounded-2xl border-l-4 border-accent-green">
              <h4 className="font-bold mb-2">Developer B (Value-Focused)</h4>
              <p className="text-sm text-white/50">"I'll build a system that automates your sales, saving you 10 hours a week."</p>
              <div className="mt-4 h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: "95%" }} className="h-full bg-accent-green" />
              </div>
              <span className="text-xs mt-2 block text-white/30">Client Interest: High</span>
            </div>
          </Reveal>
        </StaggerContainer>
        <Reveal direction="right" className="flex flex-col justify-center">
          <p className="text-2xl font-medium leading-relaxed">
            Clients understand <span className="text-accent-green">value</span>, not code. Developers who explain value clearly earn significantly more.
          </p>
        </Reveal>
      </div>

      <StaggerContainer className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {benefits.map((b, i) => (
          <Card 
            key={i} 
            delay={i * 0.1} 
            accent={b.color.includes("blue") ? "blue" : b.color.includes("green") ? "green" : "purple"}
            className="text-center flex flex-col items-center justify-center p-6"
          >
            <b.icon className={`w-8 h-8 mb-4 ${b.color}`} />
            <span className="text-sm font-bold">{b.title}</span>
          </Card>
        ))}
      </StaggerContainer>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Higher Earning Potential",
      description: "Learn to negotiate better rates and close high-ticket deals that reflect your true technical value.",
      icon: DollarSign,
      color: "green"
    },
    {
      title: "Client Confidence",
      description: "Master the art of discovery calls to build immediate trust and position yourself as an expert.",
      icon: ShieldCheck,
      color: "blue"
    },
    {
      title: "Sustainable Freelancing",
      description: "Stop the feast-and-famine cycle by building a consistent pipeline of high-quality clients.",
      icon: Zap,
      color: "purple"
    },
    {
      title: "Better Project Fit",
      description: "Learn to identify and avoid 'red flag' clients before you ever sign a contract.",
      icon: Target,
      color: "green"
    },
    {
      title: "Effective Communication",
      description: "Bridge the gap between technical jargon and business value that clients actually care about.",
      icon: MessageSquare,
      color: "blue"
    },
    {
      title: "Scalable Network",
      description: "Turn every client into a long-term partner and a source of high-quality referrals.",
      icon: Users,
      color: "purple"
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading accent="green" subtitle="Why this mini-course is the best investment for your career.">
          Key Benefits
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {benefits.map((benefit, i) => (
            <Reveal key={i} delay={i * 0.1} direction="up">
              <div className="glass p-8 rounded-[32px] border border-white/5 hover:border-white/10 transition-all group h-full">
                <div className={`w-12 h-12 rounded-2xl bg-accent-${benefit.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className={`w-6 h-6 text-accent-${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const DeepDivePerspectives = () => {
  const perspectives = [
    {
      id: "developer",
      title: "The Developer",
      subtitle: "Technical & Non-Technical",
      accent: "blue",
      content: [
        {
          label: "Technical Sales",
          text: "It's not about pitching features; it's about 'Discovery Architecture'. You are mapping business requirements to technical solutions. Every sales call is a high-level system design session."
        },
        {
          label: "Non-Technical Sales",
          text: "The 'Expert Gap'. Your job is to bridge the gap between complex logic and human value. It requires empathy to understand why a client is scared of a 404 error or a slow load time."
        }
      ]
    },
    {
      id: "freelancer",
      title: "The Freelancer",
      subtitle: "The Business of One",
      accent: "purple",
      content: [
        {
          label: "Positioning",
          text: "Moving from 'I build apps' to 'I solve business problems'. Freelancers who sell solutions rather than hours are the ones who command premium rates and respect."
        },
        {
          label: "Lead Gen",
          text: "Sales isn't just the closing; it's the pipeline. Understanding how to nurture relationships and build a reputation that precedes the first meeting."
        }
      ]
    },
    {
      id: "client",
      title: "The Client",
      subtitle: "The Buyer's Reality",
      accent: "green",
      content: [
        {
          label: "Risk Mitigation",
          text: "The client's biggest fear isn't a bug; it's a failed investment. They are looking for a partner who can prove that the project will actually work and deliver ROI."
        },
        {
          label: "Peace of Mind",
          text: "They don't buy React or Node. They buy the feeling that their business is in safe hands. Communication and transparency are often more valuable than the code itself."
        }
      ]
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading accent="blue" subtitle="Understanding the different angles of the sales process.">
          Deep Dive: Perspectives
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          {perspectives.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1} direction="up">
              <div className="glass p-10 rounded-[40px] border border-white/5 hover:border-white/20 transition-all duration-500 group h-full relative overflow-hidden">
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-accent-${p.accent}/10 blur-[80px] rounded-full group-hover:bg-accent-${p.accent}/20 transition-colors`} />
                
                <div className="relative z-10">
                  <div className={`text-xs font-bold text-accent-${p.accent} uppercase tracking-[0.2em] mb-4`}>{p.subtitle}</div>
                  <h3 className="text-3xl font-bold mb-8">{p.title}</h3>
                  
                  <div className="space-y-8">
                    {p.content.map((item, j) => (
                      <div key={j} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full bg-accent-${p.accent}`} />
                          <span className="text-sm font-bold uppercase tracking-wider text-white/80">{item.label}</span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const FrameworksSection = () => {
  return (
    <section id="frameworks" className="py-24 px-6 bg-white/[0.02] relative overflow-hidden">
      <ParallaxElement offset={-120} className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.05),transparent_70%)] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Proven systems to help you navigate any sales conversation.">
          The Sales Frameworks
        </SectionHeading>

        {/* SPIN Selling */}
        <div className="mb-32">
          <Reveal direction="up">
            <h3 className="text-3xl font-bold mb-12 text-center">SPIN Selling Framework</h3>
          </Reveal>
          <StaggerContainer className="grid md:grid-cols-4 gap-6">
            {[
              { 
                letter: "S", 
                title: "Situation", 
                desc: "Understand their current state.", 
                example: "How do you handle leads now?", 
                accent: "blue" as const
              },
              { 
                letter: "P", 
                title: "Problem", 
                desc: "Find the pain points.", 
                example: "What's the biggest bottleneck?", 
                accent: "purple" as const
              },
              { 
                letter: "I", 
                title: "Implication", 
                desc: "What happens if not fixed?", 
                example: "How much money are you losing?", 
                accent: "blue" as const
              },
              { 
                letter: "N", 
                title: "Need-Payoff", 
                desc: "Show the value of solution.", 
                example: "If we fix this, what's the gain?", 
                accent: "green" as const
              },
            ].map((item, i) => (
              <Card
                key={i}
                delay={i * 0.1}
                accent={item.accent}
                className="relative overflow-hidden group"
              >
                {/* Background Letter - Fixed visibility */}
                <div className="absolute top-4 right-4 text-7xl font-black opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                  {item.letter}
                </div>

                <h4 className={`text-xl font-bold mb-4 text-accent-${item.accent}`}>{item.title}</h4>
                <p className="text-sm text-white/60 mb-6">{item.desc}</p>
                <div className="p-4 bg-white/5 rounded-xl text-xs font-mono border border-white/10">
                  <span className="text-accent-purple block mb-1">Example:</span>
                  "{item.example}"
                </div>
              </Card>
            ))}
          </StaggerContainer>
        </div>

        {/* Doctor Analogy */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <Reveal direction="left">
            <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Stethoscope className="w-8 h-8 text-accent-purple" />
              Sales is like being a Doctor
            </h3>
            <p className="text-white/60 mb-8 leading-relaxed">
              A doctor doesn't walk into the room and hand you a pill. They ask questions, diagnose the problem, and then prescribe a solution. You should do the same.
            </p>
            <StaggerContainer className="space-y-4">
              {[
                { name: 'Symptoms', tooltip: 'Understanding the client\'s current pain points and challenges.' },
                { name: 'Diagnosis', tooltip: 'Identifying the root cause of the problems.' },
                { name: 'Prescription', tooltip: 'Proposing a tailored solution to fix the issues.' },
                { name: 'Recovery', tooltip: 'Ensuring long-term success and value realization.' }
              ].map((step, i) => (
                <Reveal key={i} direction="left" delay={i * 0.1}>
                  <div className="flex items-center gap-4 group relative cursor-help">
                    <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold text-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:bg-accent-purple group-hover:text-black">
                      {i + 1}
                    </div>
                    <span className="font-medium group-hover:text-accent-purple transition-colors">{step.name}</span>
                    
                    {/* Tooltip */}
                    <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                      <div className="bg-white text-black text-[10px] font-bold py-2 px-3 rounded-lg shadow-xl whitespace-nowrap">
                        {step.tooltip}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 w-2 h-2 bg-white rotate-45 translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </StaggerContainer>
          </Reveal>
          <Reveal direction="right" className="glass p-12 rounded-[40px] relative overflow-hidden">
            <ParallaxElement offset={20} className="absolute inset-0 bg-accent-purple/5 blur-3xl rounded-full" />
            <StaggerContainer className="relative space-y-6">
              {[
                { step: 1, label: 'Discovery (Symptoms)', icon: Users, color: 'text-accent-purple', glow: '0 0 30px rgba(168,85,247,0.6)', tooltip: 'Listen more than you talk.' },
                { step: 2, label: 'Analysis (Diagnosis)', icon: Target, color: 'text-accent-blue', glow: '0 0 30px rgba(37,99,235,0.6)', tooltip: 'Connect pain to business impact.' },
                { step: 3, label: 'Proposal (Prescription)', icon: CheckCircle2, color: 'text-accent-green', glow: '0 0 30px rgba(34,197,94,0.6)', tooltip: 'Solve the specific problem found.' },
                { step: 4, label: 'Success (Recovery)', icon: Zap, color: 'text-accent-purple', glow: '0 0 30px rgba(168,85,247,0.6)', tooltip: 'Deliver results and build trust.' }
              ].map((item, idx, arr) => (
                <Reveal key={idx} direction="right" delay={idx * 0.1}>
                  <div className="flex items-center gap-6 group cursor-help relative">
                    <div 
                      className={`w-16 h-16 rounded-2xl glass flex items-center justify-center transition-all duration-500 group-hover:scale-125 group-hover:shadow-[${item.glow}] border border-white/5 group-hover:border-white/20`}
                      style={{ boxShadow: 'none' }} // Reset default shadow to let group-hover take over
                    >
                      <item.icon className={`${item.color} w-8 h-8 transition-transform duration-500 group-hover:scale-110`} />
                    </div>
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-1">Step {item.step}</div>
                      <div className="font-bold text-lg group-hover:text-white transition-colors duration-300">{item.label}</div>
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute left-full ml-10 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-20 translate-x-4 group-hover:translate-x-0">
                      <div className="bg-black/90 backdrop-blur-md text-white text-xs font-medium py-3 px-4 rounded-xl shadow-2xl border border-white/10 whitespace-nowrap">
                        <span className="text-white/50 block text-[10px] uppercase tracking-widest mb-1">Strategy</span>
                        {item.tooltip}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 w-2 h-2 bg-black/90 border-l border-b border-white/10 rotate-45 translate-x-1" />
                      </div>
                    </div>
                  </div>
                  {idx < arr.length - 1 && <div className="w-px h-6 bg-white/10 ml-8" />}
                </Reveal>
              ))}
            </StaggerContainer>
          </Reveal>
        </div>
        {/* Negotiation */}
        <div className="max-w-5xl mx-auto relative">
          <ParallaxElement offset={60} className="absolute -top-20 -left-20 w-64 h-64 bg-accent-blue/5 rounded-full blur-3xl -z-10" />
          
          <SectionHeading accent="blue" subtitle="The art of finding a win-win without losing your profit.">
            The Negotiation Triangle
          </SectionHeading>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left" className="relative aspect-square flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dashed border-white/5 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-10 border border-dashed border-white/10 rounded-full"
              />
              
              <div className="relative w-80 h-80">
                {/* Connecting Lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full text-white/10 overflow-visible" viewBox="0 0 100 100">
                  <motion.path 
                    d="M50 5 L5 85 L95 85 Z" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                  {/* Glowing active lines */}
                  <motion.path 
                    d="M50 5 L5 85 L95 85 Z" 
                    fill="none" 
                    stroke="url(#triangle-gradient)" 
                    strokeWidth="2"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <defs>
                    <linearGradient id="triangle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Price */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-help z-10">
                  <motion.div 
                    whileHover={{ scale: 1.2, y: -5 }}
                    className="w-16 h-16 rounded-2xl bg-accent-blue flex items-center justify-center mb-3 shadow-xl shadow-accent-blue/20 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all duration-300"
                  >
                    <DollarSign className="w-8 h-8 text-black" />
                  </motion.div>
                  <span className="font-display font-bold text-sm tracking-widest text-accent-blue">PRICE</span>
                  <div className="absolute bottom-full mb-6 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white text-black text-xs font-bold py-3 px-4 rounded-xl shadow-2xl whitespace-nowrap border border-white/20">
                      The financial investment required
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 -translate-y-1.5" />
                    </div>
                  </div>
                </div>

                {/* Scope */}
                <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 flex flex-col items-center group cursor-help z-10">
                  <motion.div 
                    whileHover={{ scale: 1.2, x: -5, y: 5 }}
                    className="w-16 h-16 rounded-2xl bg-accent-purple flex items-center justify-center mb-3 shadow-xl shadow-accent-purple/20 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300"
                  >
                    <Target className="w-8 h-8 text-black" />
                  </motion.div>
                  <span className="font-display font-bold text-sm tracking-widest text-accent-purple">SCOPE</span>
                  <div className="absolute top-full mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none -translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white text-black text-xs font-bold py-3 px-4 rounded-xl shadow-2xl whitespace-nowrap border border-white/20">
                      The specific features and deliverables
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 translate-y-1.5" />
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 flex flex-col items-center group cursor-help z-10">
                  <motion.div 
                    whileHover={{ scale: 1.2, x: 5, y: 5 }}
                    className="w-16 h-16 rounded-2xl bg-accent-green flex items-center justify-center mb-3 shadow-xl shadow-accent-green/20 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all duration-300"
                  >
                    <Zap className="w-8 h-8 text-black" />
                  </motion.div>
                  <span className="font-display font-bold text-sm tracking-widest text-accent-green">TIMELINE</span>
                  <div className="absolute top-full mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none -translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white text-black text-xs font-bold py-3 px-4 rounded-xl shadow-2xl whitespace-nowrap border border-white/20">
                      The duration and project deadline
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 translate-y-1.5" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <StaggerContainer className="space-y-8">
              <Reveal direction="right">
                <h4 className="text-3xl font-bold mb-4">The Golden Rule</h4>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  Negotiation is a balancing act. If you change one side of the triangle, at least one other side <span className="text-white font-bold underline decoration-accent-blue underline-offset-4">must</span> change to maintain quality.
                </p>
              </Reveal>

              <div className="space-y-4">
                {[
                  { 
                    title: "Lower Price?", 
                    action: "Reduce Scope", 
                    desc: "Remove non-essential features to match the budget.",
                    accent: "blue"
                  },
                  { 
                    title: "Faster Delivery?", 
                    action: "Increase Price", 
                    desc: "Charge more for prioritized resources and overtime.",
                    accent: "green"
                  },
                  { 
                    title: "More Features?", 
                    action: "Extend Timeline", 
                    desc: "Add more time to ensure quality isn't compromised.",
                    accent: "purple"
                  }
                ].map((rule, i) => (
                  <Reveal key={i} direction="right" delay={i * 0.1}>
                    <div className="p-6 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-mono text-white/40">{rule.title}</span>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                        <span className={`text-sm font-bold text-accent-${rule.accent} uppercase tracking-wider`}>{rule.action}</span>
                      </div>
                      <p className="text-sm text-white/60">{rule.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal direction="up" delay={0.4}>
                <div className="p-6 bg-accent-blue/10 rounded-2xl border border-accent-blue/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                    <ShieldCheck className="w-12 h-12" />
                  </div>
                  <span className="text-xs font-bold text-accent-blue uppercase tracking-widest block mb-2">The Professional's Stance</span>
                  <p className="text-white/80 italic font-medium">
                    "I can certainly adjust the investment to $2,000, but to maintain the quality of the core product, we would need to defer the analytics dashboard to phase two."
                  </p>
                </div>
              </Reveal>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

const CommunicationSection = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <ParallaxElement offset={40} className="absolute top-0 right-0 w-64 h-64 bg-accent-green/5 rounded-full blur-3xl -z-10" />
      
      <SectionHeading accent="green" subtitle="It's not what you say, it's how you say it.">
        Client Communication
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-12">
        <StaggerContainer className="space-y-6">
          <Reveal direction="up">
            <h3 className="text-2xl font-bold mb-8">The 4 Pillars</h3>
          </Reveal>
          {[
            { title: "Listening carefully", desc: "Let the client talk 70% of the time." },
            { title: "Asking smart questions", desc: "Dig deeper into their business goals." },
            { title: "Explaining clearly", desc: "No jargon. Use simple English." },
            { title: "Staying professional", desc: "Reliability is the best sales tool." }
          ].map((item, i) => (
            <Reveal key={i} direction="left" delay={i * 0.1}>
              <div className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                <CheckCircle2 className="w-6 h-6 text-accent-green shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="text-sm text-white/50">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </StaggerContainer>

        <StaggerContainer className="space-y-6">
          <Reveal direction="up">
            <h3 className="text-2xl font-bold mb-8">Bad vs Good</h3>
          </Reveal>
          <div className="space-y-4">
            <Reveal direction="right">
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                <span className="text-xs font-bold text-red-400 uppercase mb-2 block">Bad Response</span>
                <p className="text-sm italic text-white/70">"I can build a website for you in React. It will have a CMS and be very fast."</p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.2}>
              <div className="p-4 rounded-2xl bg-accent-green/10 border border-accent-green/20">
                <span className="text-xs font-bold text-accent-green uppercase mb-2 block">Good Response</span>
                <p className="text-sm italic text-white/70">"I'll build a fast website that makes it easy for your customers to book appointments, which should increase your bookings by 20%."</p>
              </div>
            </Reveal>
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
};

const MeetingsSection = () => {
  return (
    <section className="py-24 px-6 bg-white/[0.02] relative overflow-hidden">
      <ParallaxElement offset={-50} className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.05),transparent_50%)] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <SectionHeading accent="purple" subtitle="From Zoom calls to coffee shop meetings.">
          Mastering Meetings
        </SectionHeading>

        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Before", icon: Target, items: ["Research the client", "Prepare 3 questions", "Check your tech"], accent: "blue" as const },
            { title: "During", icon: Video, items: ["Smile & Eye contact", "Take notes", "Confirm next steps"], accent: "purple" as const },
            { title: "After", icon: MessageSquare, items: ["Send a summary", "Provide a timeline", "Follow up in 48h"], accent: "green" as const },
          ].map((phase, i) => (
            <Card key={i} delay={i * 0.1} accent={phase.accent} className="relative overflow-hidden group">
              <phase.icon className={`w-24 h-24 text-accent-${phase.accent} absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500 rotate-12`} />
              <h4 className="text-xl font-bold mb-6 relative z-10">{phase.title}</h4>
              <ul className="space-y-4 relative z-10">
                {phase.items.map((item, j) => (
                  <Reveal key={j} direction="up" delay={0.2 + (j * 0.1)}>
                    <li className="flex items-center gap-3 text-sm text-white/60">
                      <div className={`w-1.5 h-1.5 rounded-full bg-accent-${phase.accent}`} />
                      {item}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </Card>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section id="cta" className="py-32 px-6 relative overflow-hidden">
      <ParallaxElement offset={100} className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/10 rounded-full blur-[160px]" />
      </ParallaxElement>

      <div className="max-w-4xl mx-auto text-center">
        <Reveal direction="up">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">Ready to turn code into <span className="text-accent-green">cash?</span></h2>
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            Most developers focus on coding. The ones who master sales become the most successful freelancers. Don't be the developer who freezes.
          </p>
          
          <button className="px-12 py-6 rounded-full bg-white text-black font-bold text-xl hover:scale-105 transition-transform shadow-2xl shadow-white/10 flex items-center gap-3 mx-auto group">
            Start Learning Sales
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="mt-16 flex items-center justify-center gap-8 opacity-40 grayscale group hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3">
              <Logo className="w-12 h-12" />
              <BrandName className="text-xl" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const CurriculumSection = () => {
  const modules = [
    {
      title: "The Sales Mindset",
      description: "Shift from being a 'feature builder' to a 'business partner'. Learn why clients buy outcomes, not code.",
      icon: Lightbulb,
      accent: "purple" as const,
      lessons: ["The Consultant vs. Order Taker", "Value-Based Pricing Basics", "Overcoming Imposter Syndrome"]
    },
    {
      title: "The Discovery Phase",
      description: "Master the art of the 'Sales Diagnostic'. Use the SPIN framework to uncover hidden pain points.",
      icon: Target,
      accent: "blue" as const,
      lessons: ["SPIN Questioning Strategy", "Active Listening Techniques", "The Doctor Analogy in Practice"]
    },
    {
      title: "The Value Pitch",
      description: "Present your services as the bridge between their current pain and their desired future state.",
      icon: TrendingUp,
      accent: "green" as const,
      lessons: ["Storytelling for Engineers", "Creating a Compelling Proposal", "ROI Calculations for Tech Projects"]
    },
    {
      title: "Handling Objections",
      description: "Learn to see objections as requests for more information. Handle price and timing concerns with ease.",
      icon: ShieldCheck,
      accent: "purple" as const,
      lessons: ["The 'Feel-Felt-Found' Method", "Price vs. Cost Conversations", "Navigating Technical Gatekeepers"]
    },
    {
      title: "Closing & Onboarding",
      description: "Seal the deal with confidence and set the stage for a successful long-term partnership.",
      icon: Handshake,
      accent: "blue" as const,
      lessons: ["The Trial Close", "Contract & Deposit Best Practices", "Kickoff Meeting Structure"]
    }
  ];

  return (
    <section id="curriculum" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading accent="purple" subtitle="A comprehensive roadmap from lead to long-term partner.">
          Course Curriculum
        </SectionHeading>

        <div className="relative mt-20">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {modules.map((module, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-center gap-8 md:gap-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className="flex-1 w-full">
                  <Reveal direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
                    <motion.div 
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="glass p-8 rounded-[32px] border border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden"
                      style={{ 
                        boxShadow: `0 0 0px rgba(0,0,0,0)` 
                      }}
                    >
                      {/* Hover Glow Effect */}
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                           style={{ 
                             background: `radial-gradient(circle at center, ${module.accent === 'purple' ? '#a855f715' : module.accent === 'blue' ? '#2563eb15' : '#22c55e15'} 0%, transparent 70%)` 
                           }} />

                      <div className={`absolute -top-24 -right-24 w-48 h-48 bg-accent-${module.accent}/10 blur-[60px] rounded-full group-hover:bg-accent-${module.accent}/20 transition-colors duration-500`} />
                      
                      <div className="flex items-start gap-6 relative z-10">
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ 
                            type: "spring",
                            stiffness: 260,
                            damping: 20,
                            delay: i * 0.1 + 0.2 
                          }}
                          whileHover={{ rotate: 12, scale: 1.1 }}
                          className={`w-14 h-14 rounded-2xl bg-accent-${module.accent}/20 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-accent-${module.accent}/30`}
                        >
                          <module.icon className={`w-7 h-7 text-accent-${module.accent}`} />
                        </motion.div>
                        <div>
                          <div className={`text-xs font-bold text-accent-${module.accent} uppercase tracking-widest mb-2`}>Module 0{i + 1}</div>
                          <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{module.title}</h3>
                          <p className="text-white/60 text-sm leading-relaxed mb-6">{module.description}</p>
                          
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {module.lessons.map((lesson, j) => (
                              <li key={j} className="flex items-center gap-2 text-xs text-white/40 group-hover:text-white/60 transition-colors">
                                <div className={`w-1 h-1 rounded-full bg-accent-${module.accent}`} />
                                {lesson}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </Reveal>
                </div>

                {/* Center Point */}
                <div className="relative z-10 hidden md:block">
                  <div className={`w-16 h-16 rounded-full glass border-4 border-black flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
                    <div className={`w-4 h-4 rounded-full bg-accent-${module.accent} shadow-[0_0_15px_var(--accent-${module.accent})]`} 
                         style={{ boxShadow: `0 0 15px ${module.accent === 'purple' ? '#a855f7' : module.accent === 'blue' ? '#2563eb' : '#22c55e'}` }} />
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Who is this guide for?",
      answer: "This guide is specifically designed for software developers, engineers, and freelancers who want to bridge the gap between technical excellence and business success. Whether you're looking for your first freelance client or trying to scale your agency, these frameworks apply."
    },
    {
      question: "How long does it take to complete?",
      answer: "The mini-course is built for busy professionals. You can digest the core frameworks in about 2 hours. However, the templates and checklists are designed to be used as a reference for years to come."
    },
    {
      question: "What exactly will I learn?",
      answer: "You'll master the SPIN discovery framework, learn to handle objections without being pushy, understand the 'Doctor Analogy' for positioning, and get practical checklists for every stage of a client meeting."
    },
    {
      question: "Is there any prior sales experience required?",
      answer: "None. In fact, it's better if you don't have traditional sales training. We focus on 'Consultative Selling' which is much more natural for analytical, problem-solving minds like developers."
    },
    {
      question: "Will this help me raise my rates?",
      answer: "Yes. The core of this course is moving from selling 'code' to selling 'business value'. When you solve $50k problems, charging $10k becomes an easy 'yes' for the client."
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-3xl mx-auto">
        <SectionHeading accent="blue" subtitle="Everything you need to know before starting.">
          Common Questions
        </SectionHeading>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={i} direction="up" delay={i * 0.1}>
              <div 
                className={`glass rounded-2xl border transition-all duration-300 ${
                  openIndex === i ? 'border-accent-blue/30 bg-white/5' : 'border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <span className={`font-bold transition-colors ${openIndex === i ? 'text-accent-blue' : 'text-white/80'}`}>
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-lg transition-all duration-300 ${openIndex === i ? 'bg-accent-blue/20 text-accent-blue rotate-180' : 'bg-white/5 text-white/40'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const DynamicBackground = () => {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      {/* Primary Gradient Blobs */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -150, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-accent-blue/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -100, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-accent-purple/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, 150, -50, 0],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-[10%] left-[20%] w-[55%] h-[55%] bg-accent-green/10 rounded-full blur-[120px]"
      />

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      <div 
        className="absolute inset-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} 
      />
    </div>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5 text-center text-white/30 text-sm">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3 text-white/60">
        <Logo className="w-6 h-6" />
        <BrandName className="text-[10px]" />
        <span className="ml-[-8px] opacity-50">© 2027</span>
      </div>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
        <a href="#" className="hover:text-white transition-colors">Contact</a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen selection:bg-accent-blue/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <PageLoader key="loader" />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <DynamicBackground />
            <Navbar />
            
            <main>
              <Hero />
              <ProblemSection />
              <WhatIsSales />
              <WhySalesSection />
              <BenefitsSection />
              <DeepDivePerspectives />
              <FrameworksSection />
              <CommunicationSection />
              <MeetingsSection />
              <CurriculumSection />
              <FAQSection />
              <CTASection />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
