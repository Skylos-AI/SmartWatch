"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { VideoPlaceholder } from "@/components/VideoPlaceholder";

const conditions = [
  "Cardiac Monitoring (Arrhythmia, AFib)",
  "Hypertension Management",
  "Diabetes & Metabolic Tracking",
  "Obesity & Sleep Apnea",
  "Post-Discharge Recovery"
];

export function UseCaseFocus() {
  return (
    <section className="py-24 bg-navy/80 relative overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Built for <span className="text-teal">High-Risk Care</span>
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            Not all patients require the same level of attention. VitalWatch AI is specifically engineered 
            to protect your most vulnerable populations—elderly patients and those managing complex chronic conditions—providing absolute peace of mind between clinical visits.
          </p>
          
          <ul className="space-y-4 mb-8">
            {conditions.map((item, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                className="flex items-center gap-3 text-white/90"
              >
                <CheckCircle2 className="text-teal shrink-0" size={20} />
                <span className="font-medium text-lg">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right Asset */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
           className="relative mt-8 lg:mt-0"
        >
          <div className="absolute -inset-4 bg-teal/10 rounded-[3rem] blur-2xl -z-10" />
          <div className="rounded-3xl p-2 bg-gradient-to-tr from-white/10 to-transparent backdrop-blur-sm border border-white/10 shadow-2xl relative">
            {/* Using VideoPlaceholder since it represents an AI-generated asset slot */}
            <VideoPlaceholder 
              title="Elderly Patient Relaxing at Home" 
              className="w-full aspect-square md:aspect-[4/3] rounded-2xl" 
            />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
