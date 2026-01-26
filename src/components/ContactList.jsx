import React, { useState, useCallback, memo } from 'react';
import ContactCard from './ContactCard';

const ContactList = ({ contacts, totalContacts }) => {
  const [expandedId, setExpandedId] = useState(null);

  const handleToggle = useCallback((id) => {
    setExpandedId(prev => (prev === id ? null : id));
  }, []);

  if (totalContacts === 0) {
    return <EmptyState />;
  }

  if (contacts.length === 0) {
    return <NoMatchesState />;
  }

  return (
    <div className="pb-20 pt-4">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id || `${contact.name}-${contact.branch}`}
          contact={contact}
          isExpanded={expandedId === (contact.id || `${contact.name}-${contact.branch}`)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
};

const EmptyState = memo(() => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
      <span className="text-3xl">📇</span>
    </div>
    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">No Contacts Found</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
      Upload a CSV file from the menu to populate your contact list.
    </p>
  </div>
));

const NoMatchesState = memo(() => (
  <div className="flex flex-col items-center justify-center min-h-[40vh] px-8 text-center pt-20">
    <p className="text-sm text-gray-500 dark:text-gray-400">
      No matches found for your search.
    </p>
  </div>
));

export default memo(ContactList);
