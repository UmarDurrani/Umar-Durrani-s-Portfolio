import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/50 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            © 2025 Umar Durrani. All Rights Reserved. Made with 
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> 
            {/* and <span className="text-gradient font-semibold">React</span> */}
          </p>
        </motion.div>
      </div>
      
      {/* Subtle gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
    </footer>
  );
};
