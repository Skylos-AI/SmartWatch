"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "VitalWatch AI completely transformed how we manage our high-risk cardiac patients. We've seen a 40% reduction in preventable emergency room visits since deployment.",
    name: "Dr. Sarah Jenkins",
    role: "Chief Medical Officer",
    clinic: "Oakhaven Cardiology Group",
    initials: "SJ"
  },
  {
    quote: "The seamless integration into our existing workflows meant our nursing staff didn't skip a beat. The AI anomaly detection is like having an extra set of expert eyes 24/7.",
    name: "Marcus Thorne, RN",
    role: "Director of Nursing",
    clinic: "Valleydale Senior Care",
    initials: "MT"
  },
  {
    quote: "Unlike consumer wearables that give us disjointed data, this platform gives us clinical-grade, actionable longitudinal trends. It's the future of outpatient monitoring.",
    name: "Dr. Emily Chen",
    role: "Internal Medicine Director",
    clinic: "Horizon Health Network",
    initials: "EC"
  }
];

export function Testimonials() {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // We duplicate the array to create a seamless infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-navy relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Trusted by Leading Clinics</h2>
        <p className="text-lg text-white/60 max-w-2xl mx-auto">
          Hear from the care teams who are proactively managing patient health with VitalWatch AI.
        </p>
      </div>

      <div 
        className="relative flex overflow-x-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left/Right Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 px-6"
          ref={containerRef}
          animate={{ x: isHovered ? undefined : ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          style={{ width: "max-content" }}
        >
          {duplicatedTestimonials.map((testimonial, i) => (
            <Card 
              key={`${testimonial.name}-${i}`}
              className={cn(
                "w-[350px] md:w-[450px] shrink-0 p-8 flex flex-col justify-between transition-transform duration-300",
                isHovered ? "scale-[0.98] opacity-60 hover:scale-100 hover:opacity-100" : ""
              )}
            >
              <div className="mb-8">
                <Quote className="text-teal/30 mb-4" size={32} />
                <p className="text-white/80 text-lg leading-relaxed italic">
                  &quot;{testimonial.quote}&quot;
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal/20 text-teal flex items-center justify-center font-bold text-lg ring-2 ring-teal/30">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                  <p className="text-sm text-teal/80 font-medium">{testimonial.clinic}</p>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
