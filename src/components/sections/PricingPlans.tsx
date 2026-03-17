"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    description: "For small private practices looking to introduce continuous monitoring.",
    patients: "Up to 20 patients",
    monthlyPrice: 499,
    annualPrice: 399,
    features: [
      "Real-time vitals monitoring",
      "Standard threshold alerts",
      "7-day data retention",
      "Email support",
      "Basic reporting"
    ],
    recommended: false,
  },
  {
    name: "Professional",
    description: "The ideal solution for growing clinics requiring advanced patient oversight.",
    patients: "Up to 100 patients",
    monthlyPrice: 1299,
    annualPrice: 999,
    features: [
      "Everything in Starter",
      "AI anomaly detection alerts",
      "SMS & Push notifications",
      "30-day longitudinal data",
      "Priority 24/7 support",
      "EHR integration (Standard)"
    ],
    recommended: true,
  },
  {
    name: "Enterprise",
    description: "Full-scale deployment for hospital networks and large medical groups.",
    patients: "Unlimited patients",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    features: [
      "Everything in Professional",
      "Custom AI models per cohort",
      "Unlimited data retention",
      "Dedicated success manager",
      "Custom EHR/EMR integrations",
      "White-label options"
    ],
    recommended: false,
  }
];

export function PricingPlans() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-navy relative z-10">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, Predictable Pricing</h2>
          <p className="text-lg text-white/60 mb-10">
            Scale your remote patient monitoring program without unpredictable hardware fees.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm font-medium transition-colors", !isAnnual ? "text-white" : "text-white/50")}>Monthly</span>
            
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-teal"
              aria-pressed={isAnnual}
              aria-label="Toggle annual billing"
            >
              <motion.div
                className="absolute top-1 left-1 w-6 h-6 bg-teal rounded-full shadow-md"
                animate={{ x: isAnnual ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            
            <span className={cn("text-sm font-medium flex items-center gap-2 transition-colors", isAnnual ? "text-white" : "text-white/50")}>
              Annually <span className="bg-teal/20 text-teal text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn("h-full relative", plan.recommended && "md:-mt-6 md:mb-6 z-10")}
            >
              {plan.recommended && (
                <div className="absolute -top-4 inset-x-0 flex justify-center z-20">
                  <div className="bg-teal text-navy text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Recommended
                  </div>
                </div>
              )}
              
              <Card className={cn(
                "h-full p-8 flex flex-col transition-all duration-300",
                plan.recommended ? "border-teal/50 shadow-[0_0_40px_rgba(0,212,200,0.15)] bg-gradient-to-b from-teal/10 to-transparent" : ""
              )}>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/60 text-sm h-10">{plan.description}</p>
                </div>
                
                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1 mb-2">
                    {typeof plan.monthlyPrice === "number" ? (
                      <>
                        <span className="text-4xl font-bold text-white">${isAnnual ? plan.annualPrice : plan.monthlyPrice}</span>
                        <span className="text-white/50">/mo</span>
                      </>
                    ) : (
                      <span className="text-4xl font-bold text-white">{plan.monthlyPrice}</span>
                    )}
                  </div>
                  <div className="text-teal font-medium text-sm">
                    {plan.patients}
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check size={18} className="text-teal shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.recommended ? "primary" : "outline"}
                  className="w-full mt-auto"
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
