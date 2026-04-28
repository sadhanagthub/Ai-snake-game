import { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NeonButtonProps {
  icon: LucideIcon;
  onClick: () => void;
  label?: string;
  isActive?: boolean;
  color?: 'cyan' | 'pink' | 'purple' | 'green';
}

export const NeonButton = ({ icon: Icon, onClick, label, isActive, color = 'cyan' }: NeonButtonProps) => {
  const colorMap = {
    cyan: 'border-cyan- glow text-cyan-glow shadow-[4px_4px_0px_#ff00ff] hover:shadow-[-4px_-4px_0px_#ff00ff]',
    pink: 'border-magenta-glow text-magenta-glow shadow-[4px_4px_0px_#00ffff] hover:shadow-[-4px_-4px_0px_#00ffff]',
    purple: 'border-purple-400 text-purple-400 shadow-[4px_4px_0px_#00ffff] hover:shadow-[-4px_-4px_0px_#00ffff]',
    green: 'border-green-400 text-green-400 shadow-[4px_4px_0px_#ff00ff] hover:shadow-[-4px_-4px_0px_#ff00ff]',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 2, y: 2 }}
      whileTap={{ scale: 0.98, x: -2, y: -2 }}
      onClick={onClick}
      className={`flex items-center gap-3 px-6 py-3 border-4 transition-all duration-100 bg-black ${colorMap[color]} ${
        isActive ? 'invert' : ''
      } font-sans text-xs tracking-tighter uppercase`}
    >
      <Icon size={16} />
      {label && <span data-text={label}>{label}</span>}
    </motion.button>
  );
};
