import Link from "next/link";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-navy/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold text-xl">
          <Activity className="text-teal" size={28} />
          <span>VitalWatch AI</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <Link href="#how-it-works" className="hover:text-teal transition-colors">How it Works</Link>
          <Link href="#features" className="hover:text-teal transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-teal transition-colors">Pricing</Link>
          <Button>Request Demo</Button>
        </nav>
      </div>
    </header>
  );
}
