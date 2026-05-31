import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    // min-w-0 ve p-4 gibi özelliklerin olduğundan emin ol
    <div className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden ${className}`}>
      {children}
    </div>
  );
};