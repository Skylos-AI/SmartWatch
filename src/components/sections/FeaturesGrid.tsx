"use client";

import { motion } from "framer-motion";
import { Activity, ShieldAlert, BellRing, UserCheck, LineChart, Database } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: <Activity size={24} className="text-teal" />,
    title: "Real-Time Vitals",
    description: "Continuous monitoring of HR, SpO2, and HRV.",
    className: "md:col-span-2 md:row-span-1",
  },
  {
    icon: <ShieldAlert size={24} className="text-teal" />,
    title: "AI Anomaly Detection",
    description: "Machine learning flags early warning signs.",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    icon: <BellRing size={24} className="text-teal" />,
    title: "Automated Alerts",
    description: "Instant notifications sent straight to the care team.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: <UserCheck size={24} className="text-teal" />,
    title: "High-Risk Flagging",
    description: "Automatically prioritize patients who need intervention.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: <LineChart size={24} className="text-teal" />,
    title: "Longitudinal Tracking",
    description: "View historical data trends to inform care plans.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: <Database size={24} className="text-teal" />,
    title: "HIPAA-Ready Data",
    description: "End-to-end encryption for all patient information.",
    className: "md:col-span-2 md:row-span-1",
  }
];

export function FeaturesGrid() {
  return (
    <section id="features" className="py-24 bg-navy relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-teal/10 border border-teal/20 text-teal text-sm font-medium mb-6"
          >
            Capabilities
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Enterprise Features, <br />Consumer Simplicity</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto auto-rows-[250px] md:auto-rows-[200px]">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn("h-full", feature.className)}
            >
              <Card className="h-full p-6 flex flex-col justify-between hover:border-teal/50 hover:shadow-[0_0_30px_rgba(0,212,200,0.15)] group transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02]">
                {/* Subtle background glow effect on hover */}
                <div className="absolute -right-20 -top-20 w-40 h-40 bg-teal/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal transition-colors duration-300">{feature.title}</h3>
                  <p className="text-white/60 text-sm md:text-base">{feature.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
