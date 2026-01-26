import React from 'react';
import { Menu, Search } from 'lucide-react';

const TopBar = ({ onMenuClick, searchQuery, onSearchChange, onFocusChange, inputRef }) => {
  const handleFocus = () => {
    onFocusChange?.(true);
  };

  const handleBlur = () => {
    onFocusChange?.(false);
  };

  const handleClear = () => {
    onSearchChange('');
    inputRef?.current?.focus();
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-40 flex items-center px-4 safe-top">
      <button 
        onPointerDown={() => {
          onMenuClick();
        }}
        className="p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors active:scale-95 touch-none"
        aria-label="Menu"
      >
        <Menu size={24} />
      </button>
      
      <div className="flex-1 ml-2 relative search-wrapper">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search Name/Branch/Phone number"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="w-full h-10 pl-10 pr-4 bg-gray-100 dark:bg-gray-800 border-none rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
        />
        {searchQuery && (
          <button 
            onClick={handleClear}
            className="absolute inset-y-0 right-3 flex items-center active:scale-90 transition-transform"
          >
            <span className="px-2 py-0.5 bg-blue-500 text-white text-xs font-medium rounded">
              Clear
            </span>
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;
