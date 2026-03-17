"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function AnimatedCounter({ value, prefix = "", suffix = "", decimals = 0 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => 
    `${prefix}${latest.toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function MetricsBar() {
  const metrics = [
    { value: 98.6, decimals: 1, suffix: "%", label: "Anomaly Detection Accuracy" },
    { value: 30, prefix: "< ", suffix: "s", label: "Alert Response Time" },
    { value: 12, suffix: "+", label: "Vital Signs Tracked" },
    { value: 3, suffix: "x", label: "Reduction in Emergencies" }
  ];

  return (
    <section className="py-20 bg-teal/5 border-y border-white/10 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/10">
          {metrics.map((metric, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-bold text-teal mb-3 font-mono tracking-tight drop-shadow-[0_0_15px_rgba(0,212,200,0.3)]">
                <AnimatedCounter 
                  value={metric.value} 
                  decimals={metric.decimals} 
                  prefix={metric.prefix} 
                  suffix={metric.suffix} 
                />
              </div>
              <div className="text-sm md:text-base text-white/70 font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
