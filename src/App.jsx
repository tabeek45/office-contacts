import React, { useState, useCallback, memo, useRef, useEffect } from 'react';
import TopBar from './components/TopBar';
import SideBar from './components/SideBar';
import ContactList from './components/ContactList';
import { useContacts } from './hooks/useContacts';
import { useTheme } from './hooks/useTheme';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Memoize components to prevent re-renders on unrelated state changes
const MemoizedTopBar = memo(TopBar);
const MemoizedSideBar = memo(SideBar);
const MemoizedContactList = memo(ContactList);

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef(null);
  const { isDarkMode, toggleTheme } = useTheme();
  const { 
    contacts, 
    totalContacts, 
    searchQuery, 
    setSearchQuery, 
    uploadContacts, 
    clearContacts 
  } = useContacts();

  const openSidebar = useCallback(() => setIsSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);
  const handleSearchFocusChange = useCallback((focused) => {
    setIsSearchFocused(focused);
  }, []);
  const handleFloatingSearchClick = useCallback(() => {
    searchInputRef.current?.focus();
  }, []);

  // Handle auto-blur when clicking outside search
  useEffect(() => {
    const handleInteraction = (e) => {
      // If search is focused and we click outside the search wrapper, blur it
      if (isSearchFocused && searchInputRef.current && !e.target.closest('.search-wrapper')) {
        searchInputRef.current.blur();
      }
    };

    // Use capture phase to ensure it's handled before other interactions
    document.addEventListener('pointerdown', handleInteraction, true);
    return () => document.removeEventListener('pointerdown', handleInteraction, true);
  }, [isSearchFocused]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <MemoizedTopBar 
        onMenuClick={openSidebar} 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFocusChange={handleSearchFocusChange}
        inputRef={searchInputRef}
      />
      
      <MemoizedSideBar 
        isOpen={isSidebarOpen} 
        onClose={closeSidebar}
        onUpload={uploadContacts}
        onClear={clearContacts}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />
      
      <main className="pt-16 min-h-[calc(100vh-4rem)]">
        <MemoizedContactList 
          contacts={contacts} 
          totalContacts={totalContacts} 
        />
      </main>

      {totalContacts > 0 && (
        <ContactCount count={contacts.length} />
      )}

      <AnimatePresence>
        {!isSearchFocused && (
          <motion.button
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ 
              scale: 0.7, 
              opacity: 0,
              transition: { duration: 0.15, ease: "easeIn" }
            }}
            transition={{ 
              duration: 0.18, 
              delay: 0.04, 
              ease: "easeOut" 
            }}
            onClick={handleFloatingSearchClick}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-20 right-4 w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full shadow-lg flex items-center justify-center z-30"
            aria-label="Focus search"
          >
            <Search size={24} className="text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// Separate component for contact count to isolate its renders
const ContactCount = memo(({ count }) => (
  <div className="fixed bottom-4 right-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm text-[10px] font-medium text-gray-400 uppercase tracking-widest z-30 pointer-events-none">
    {count} {count === 1 ? 'Contact' : 'Contacts'}
  </div>
));

export default App;
