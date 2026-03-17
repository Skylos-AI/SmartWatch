import Link from "next/link";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 py-12 text-white/70 text-sm">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-white font-semibold text-xl">
            <Activity className="text-teal" size={24} />
            <span>VitalWatch AI</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-teal transition-colors">Product</Link>
            <Link href="#pricing" className="hover:text-teal transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-teal transition-colors">Contact</Link>
            <Link href="#" className="hover:text-teal transition-colors">Privacy</Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} VitalWatch AI. All rights reserved.</p>
          <p className="flex items-center gap-2 text-teal/80">
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            HIPAA-compliant infrastructure. Patient data is encrypted end-to-end.
          </p>
        </div>
      </div>
    </footer>
  );
}
