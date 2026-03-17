import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface VideoPlaceholderProps {
  src?: string;
  className?: string;
  title?: string;
}

export function VideoPlaceholder({ src, className, title = "AI Motion Asset Placeholder" }: VideoPlaceholderProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-2xl bg-navy/50 border border-white/10", className)}>
        <video 
          src={src} 
          className="w-full h-full object-cover" 
          autoPlay 
          loop 
          muted 
          playsInline
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center", className)}>
      <div className="w-16 h-16 rounded-full bg-teal/10 text-teal flex items-center justify-center mb-6 ring-1 ring-teal/50 shadow-[0_0_30px_rgba(0,212,200,0.2)]">
        <Play size={24} className="ml-1" />
      </div>
      <h3 className="text-xl font-medium text-white mb-2">{title}</h3>
      <p className="text-sm text-white/60 max-w-sm">
        Ready for AI-generated motion video. Pass the <code className="text-teal font-mono">src</code> prop to render the asset.
      </p>
    </div>
  );
}
