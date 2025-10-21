import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

interface BreadcrumbProps {
  items: string[];
  onNavigate: (index: number) => void;
}

export const Breadcrumb = ({ items, onNavigate }: BreadcrumbProps) => {
  if (items.length <= 1) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2 mb-4 text-sm"
    >
      <button
        onClick={() => onNavigate(0)}
        className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
      >
        <Home className="w-4 h-4" />
      </button>
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-2"
        >
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <button
            onClick={() => onNavigate(index)}
            className={`${
              index === items.length - 1
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-primary'
            } transition-colors`}
          >
            {item}
          </button>
        </motion.div>
      ))}
    </motion.div>
  );
};
