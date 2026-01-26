import { useRef, useState, useEffect, useCallback, memo } from 'react';
import { Upload, Moon, Sun, Trash2, X, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseContactsCSV } from '../utils/csvParser';
import { useTap } from '../hooks/useTap';

const SideBar = ({ isOpen, onClose, onUpload, onClear, isDarkMode, onToggleTheme }) => {
  const fileInputRef = useRef(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setShowDeleteConfirm(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const contacts = await parseContactsCSV(file);
        onUpload(contacts);
        onClose();
        e.target.value = '';
      } catch (error) {
        alert('Error parsing CSV file. Please ensure it follows the correct format.');
        console.error(error);
      }
    }
  }, [onUpload, onClose]);

  const confirmDelete = useCallback(() => {
    onClear();
    setShowDeleteConfirm(false);
    onClose();
  }, [onClear, onClose]);

  const handleClose = useCallback((e) => {
    if (e) e.preventDefault();
    onClose();
  }, [onClose]);

  const toggleThemeInstant = useCallback((e) => {
    if (e) e.preventDefault();
    onToggleTheme();
  }, [onToggleTheme]);

  const closeHandlers = useTap(handleClose);
  const uploadHandlers = useTap(handleUploadClick);
  const themeHandlers = useTap(toggleThemeInstant);
  const showDeleteHandlers = useTap(() => setShowDeleteConfirm(true));
  const confirmDeleteHandlers = useTap(confirmDelete);
  const cancelDeleteHandlers = useTap(() => setShowDeleteConfirm(false));

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 touch-none"
            {...closeHandlers}
          />
          
          {/* Sidebar Content */}
          <motion.aside 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.1 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-gray-900 z-50 shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Settings</h2>
              <button 
                {...closeHandlers}
                className="p-2 -mr-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors active:scale-95"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {!showDeleteConfirm ? (
                <>
                  <button 
                    {...uploadHandlers}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left active:bg-gray-200 dark:active:bg-gray-700"
                  >
                    <Upload size={20} className="text-blue-500" />
                    <span className="font-medium">Upload CSV</span>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept=".csv" 
                      className="hidden" 
                    />
                  </button>

                  <button 
                    {...themeHandlers}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left active:bg-gray-200 dark:active:bg-gray-700"
                  >
                    {isDarkMode ? (
                      <>
                        <Sun size={20} className="text-yellow-500" />
                        <span className="font-medium">Light Mode</span>
                      </>
                    ) : (
                      <>
                        <Moon size={20} className="text-indigo-500" />
                        <span className="font-medium">Dark Mode</span>
                      </>
                    )}
                  </button>

                  <button 
                    {...showDeleteHandlers}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left active:bg-red-100 dark:active:bg-red-900/40"
                  >
                    <Trash2 size={20} />
                    <span className="font-medium">Delete all contacts</span>
                  </button>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.1 }}
                  className="bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl border border-red-100 dark:border-red-900/30"
                >
                  <div className="flex items-center space-x-2 text-red-600 dark:text-red-400 mb-2">
                    <AlertTriangle size={20} />
                    <span className="font-bold">Are you sure?</span>
                  </div>
                  <p className="text-sm text-red-700 dark:text-red-300 mb-4 leading-relaxed">
                    This will permanently delete all stored contacts.
                  </p>
                  <div className="flex space-x-2">
                    <button 
                      {...confirmDeleteHandlers}
                      className="flex-1 bg-red-600 text-white py-2 rounded-xl font-bold shadow-sm hover:bg-red-700 transition-colors active:scale-95"
                    >
                      Delete
                    </button>
                    <button 
                      {...cancelDeleteHandlers}
                      className="flex-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2 rounded-xl font-bold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors active:scale-95"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-gray-800">
              <p className="text-xs text-center text-gray-400">
                Contacts are stored locally on your device.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default memo(SideBar);
