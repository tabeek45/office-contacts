import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const SnackbarContext = createContext(null);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider');
  }
  return context;
};

export const SnackbarProvider = ({ children }) => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const timerRef = useRef(null);

  const showSnackbar = useCallback((message) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    
    setSnackbar({ open: true, message });
    
    timerRef.current = setTimeout(() => {
      setSnackbar({ open: false, message: '' });
    }, 2000);
  }, []);

  return (
    <SnackbarContext.Provider value={showSnackbar}>
      {children}
      <AnimatePresence>
        {snackbar.open && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[100] bg-gray-900/90 dark:bg-white/90 backdrop-blur-md text-white dark:text-gray-900 px-5 py-3 rounded-2xl shadow-2xl text-sm font-bold flex items-center space-x-3 pointer-events-none border border-white/10 dark:border-black/5"
          >
            <CheckCircle size={18} className="text-green-400 dark:text-green-600" />
            <span>{snackbar.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </SnackbarContext.Provider>
  );
};
