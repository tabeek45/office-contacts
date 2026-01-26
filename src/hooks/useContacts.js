import { useState, useEffect, useMemo, useCallback } from 'react';

export const useContacts = () => {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('contacts');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (!trimmedQuery) return contacts;
    
    return contacts.filter(contact => 
      contact.name.toLowerCase().includes(trimmedQuery) ||
      contact.branch.toLowerCase().includes(trimmedQuery) ||
      contact.cell.toLowerCase().includes(trimmedQuery)
    );
  }, [contacts, searchQuery]);

  const uploadContacts = useCallback((newContacts) => {
    setContacts(newContacts);
  }, []);

  const clearContacts = useCallback(() => {
    setContacts([]);
  }, []);

  const updateSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  return {
    contacts: filteredContacts,
    totalContacts: contacts.length,
    searchQuery,
    setSearchQuery: updateSearch,
    uploadContacts,
    clearContacts
  };
};
