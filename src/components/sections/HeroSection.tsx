"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { VideoPlaceholder } from "@/components/VideoPlaceholder";

export function HeroSection() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("problem-statement");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-teal/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 border border-teal/20 text-teal text-sm font-medium mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
            </span>
            Next-Gen Clinic Monitoring
          </motion.div>

          <h1 className="text-5xl lg:text-7xl font-bold font-sans tracking-tight mb-6 leading-[1.1]">
            Your Patients, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-blue-400">
              Always Under the Right Watch.
            </span>
          </h1>
          
          <p className="text-lg lg:text-xl text-white/70 mb-8 leading-relaxed max-w-xl">
            AI-powered smartwatch monitoring for clinics &mdash; real-time vitals, instant anomaly alerts, zero friction.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="w-full sm:w-auto">Request a Demo</Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto overflow-hidden relative group">
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">See How It Works</span>
              <div className="absolute inset-0 bg-teal transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0" />
            </Button>
          </div>
        </motion.div>

        {/* Right Asset */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          <div className="w-full h-full max-h-[500px] lg:max-h-full rounded-3xl p-2 bg-gradient-to-tr from-white/5 to-white/20 backdrop-blur-md border border-white/10 shadow-2xl shadow-teal/5 transform md:-rotate-2 hover:rotate-0 transition-transform duration-700">
            <VideoPlaceholder 
              className="w-full h-full rounded-2xl" 
              title="Smartwatch Vitals Dashboard (Motion)" 
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 text-white/50 hover:text-teal transition-colors"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
