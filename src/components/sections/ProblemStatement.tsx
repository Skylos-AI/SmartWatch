"use client";

import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { Activity, ShieldAlert, Network } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface Problem {
  icon: ReactNode;
  title: string;
  description: string;
}

const problems: Problem[] = [
  {
    icon: <Activity size={32} className="text-teal" />,
    title: "Reactive, Not Preventive",
    description: "Clinics often only see patient data during visits, leading to delayed interventions for critical health events."
  },
  {
    icon: <ShieldAlert size={32} className="text-teal" />,
    title: "High-Risk Blindspots",
    description: "Patients with chronic conditions go unmonitored between appointments, increasing the risk of emergencies."
  },
  {
    icon: <Network size={32} className="text-teal" />,
    title: "Fragmented Health Data",
    description: "Vitals collected by consumer devices lack clinical context and don't integrate seamlessly into provider workflows."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function ProblemStatement() {
  return (
    <section id="problem-statement" className="py-24 relative z-10 bg-navy/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The Blindspot in Modern Care</h2>
          <p className="text-lg text-white/60">
            Despite advances in technology, doctors are still relying on snapshot data from infrequent visits. 
            The result? Missed warning signs and poorer patient outcomes.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {problems.map((problem, index) => (
            <motion.div key={index} variants={itemVariants} className="h-full">
              <Card className="p-8 h-full hover:border-teal/30 hover:shadow-[0_0_30px_rgba(0,212,200,0.1)] transition-all duration-300 group">
                <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {problem.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-teal transition-colors duration-300">
                  {problem.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {problem.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
