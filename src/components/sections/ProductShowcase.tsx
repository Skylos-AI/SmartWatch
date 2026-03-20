"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VideoPlaceholder } from "@/components/VideoPlaceholder";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    title: "Patient Wears the Smartwatch",
    description: "Clinical-grade vital monitoring begins instantly. The smartwatch tracks heart rate, SpO2, HRV, and blood pressure continuously.",
    videoTitle: "Wrist closeup with live vitals display",
  },
  {
    id: 2,
    title: "Data Streams in Real-Time",
    description: "Vitals are securely transmitted to the cloud via cellular or Wi-Fi, ensuring continuous monitoring without patient intervention.",
    videoTitle: "Abstract data flowing to cloud",
  },
  {
    id: 3,
    title: "AI Detects Anomalies",
    description: "Our proprietary AI analyzes trends to identify early warning signs, flagging abnormalities before they become emergencies.",
    videoTitle: "Dashboard view with triggered alert",
  },
  {
    id: 4,
    title: "Instant Doctor Notification",
    description: "If an anomaly is detected, the on-call physician is instantly alerted via mobile or tablet with actionable clinical context.",
    videoTitle: "Split screen: doctor notified & patient",
  },
  {
    id: 5,
    title: "Full Clinic Oversight",
    description: "The clinic dashboard provides a triaged view of all monitored patients, color-coded by health status for efficient rounding.",
    videoTitle: "Clinic dashboard list view",
  }
];

export function ProductShowcase() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-24 relative bg-navy">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-[800px] bg-teal/5 rounded-full blur-[200px] -z-10" />
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">How VitalWatch AI Works</h2>
          <p className="text-lg text-white/60">
            A seamless, zero-friction process from wrist to clinic dashboard.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 relative">
          {/* Left: Text Steps */}
          <div className="lg:w-1/2 relative space-y-48 pb-[30vh]">
            {/* Connection line */}
            <div className="absolute left-10 top-10 bottom-0 w-0.5 bg-white/10 hidden md:block" />

            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0.3, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                onViewportEnter={() => setActiveStep(index)}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                className={cn(
                  "relative z-10 p-8 rounded-2xl transition-all duration-500 md:ml-24",
                  activeStep === index 
                    ? "bg-white/5 border border-white/10 shadow-[0_0_40px_rgba(0,212,200,0.1)] opacity-100 ring-1 ring-white/10" 
                    : "opacity-40 scale-[0.98] border border-transparent"
                )}
              >
                {/* Timeline dot */}
                <div className={cn(
                  "absolute -left-[65px] top-12 w-5 h-5 rounded-full border-4 transition-colors duration-500 hidden md:block",
                  activeStep === index ? "bg-teal border-navy shadow-[0_0_15px_rgba(0,212,200,0.8)]" : "bg-white/20 border-navy"
                )} />

                <div className="text-teal font-mono text-sm tracking-widest font-bold mb-4">STEP 0{step.id}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-white/60 text-lg leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Right: Sticky Video */}
          <div className="lg:w-1/2 relative">
            <div className="sticky top-32 h-[450px] lg:h-[600px] w-full">
              <div className="w-full h-full rounded-3xl p-2 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 shadow-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="w-full h-full absolute inset-0 p-2"
                  >
                    <VideoPlaceholder 
                      className="w-full h-full rounded-[22px]"
                      title={steps[activeStep].videoTitle}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
