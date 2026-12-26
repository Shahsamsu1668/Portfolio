import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-[#7F8C8D] bg-[#2C3E50] px-4 py-3 text-sm font-medium text-[#ECF0F1] shadow-xl"
          role="status"
          aria-live="polite"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#34495E] text-[#ECF0F1]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
