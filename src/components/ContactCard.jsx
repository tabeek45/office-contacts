import React, { memo, useCallback } from 'react';
import { Phone, MessageSquare, Mail, User, Building2, Briefcase, Hash, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTap } from '../hooks/useTap';
import { useSnackbar } from '../context/SnackbarContext';

const ContactCard = ({ contact, isExpanded, onToggle }) => {
  const contactId = contact.id || `${contact.name}-${contact.branch}`;
  const showSnackbar = useSnackbar();

  const handleCopy = useCallback((e, text, label) => {
    e.stopPropagation();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      showSnackbar(`${label} copied`);
    });
  }, [showSnackbar]);

  const handleToggle = useCallback((e) => {
    // We use pointer down for instant feel, prevent default if needed
    onToggle(contactId);
  }, [onToggle, contactId]);

  const handleDial = useCallback((e, number) => {
    e.stopPropagation();
    if (!number) return;
    window.location.href = `tel:${number}`;
  }, []);

  const handleWhatsApp = useCallback((e, number) => {
    e.stopPropagation();
    if (!number) return;
    const cleanNumber = number.replace(/\+/g, '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  }, []);

  const handleEmail = useCallback((e, email) => {
    e.stopPropagation();
    if (!email) return;
    window.location.href = `mailto:${email}`;
  }, []);

  const rowHandlers = useTap(handleToggle);

  const handleDialClick = useCallback((e) => handleDial(e, contact.cell), [handleDial, contact.cell]);
  const dialHandlers = useTap(handleDialClick);

  const handleWhatsAppClick = useCallback((e) => handleWhatsApp(e, contact.cell), [handleWhatsApp, contact.cell]);
  const whatsAppHandlers = useTap(handleWhatsAppClick);

  const handleCopyCell = useCallback((e) => handleCopy(e, contact.cell, 'Phone number'), [handleCopy, contact.cell]);
  const copyCellHandlers = useTap(handleCopyCell);

  return (
    <div className="mx-4 my-2 overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm bg-[var(--card-bg)]">
      <div 
        {...rowHandlers}
        className="flex items-center px-4 py-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors active:bg-gray-100 dark:active:bg-gray-800 touch-manipulation"
      >
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 truncate">
            {contact.name || 'No Name'}
          </h3>
          <div className="flex items-center space-x-2 mt-0.5">
            <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold truncate">
              {contact.cell || 'No Cell'}
            </p>
            {contact.cell && (
              <button 
                {...copyCellHandlers}
                className="p-1 text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400 transition-colors active:scale-90"
              >
                <Copy size={12} />
              </button>
            )}
          </div>
          <div className="flex items-center mt-1 text-gray-500 dark:text-gray-400">
            <Building2 size={12} className="mr-1 flex-shrink-0" />
            <span className="text-xs truncate">{contact.branch || 'No Branch'}</span>
          </div>
        </div>

        <div className="flex space-x-2 shrink-0">
          <button 
            {...dialHandlers}
            className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl transition-colors active:scale-90"
          >
            <Phone size={18} />
          </button>
          <button 
            {...whatsAppHandlers}
            className="p-2.5 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl transition-colors active:scale-90"
          >
            <MessageSquare size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.1, ease: 'linear' }}
            className="overflow-hidden bg-gray-50/50 dark:bg-gray-900/30 border-t border-gray-100 dark:border-gray-800"
          >
            <div className="px-4 pb-6 pt-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <DetailRow icon={<Hash size={14} />} label="Employee ID" value={contact.id} />
                    <DetailRow icon={<Briefcase size={14} />} label="Designation" value={contact.designation} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <DetailRow icon={<Building2 size={14} />} label="Department" value={contact.department} />
                    <DetailRow icon={<Building2 size={14} />} label="Branch Office" value={contact.branch} />
                  </div>
                  
                  <div className="pt-2 border-t border-gray-50 dark:border-gray-700/50 space-y-4">
                    <ActionRow 
                      icon={<Mail size={14} />} 
                      label="Email" 
                      value={contact.email} 
                      onClick={(e) => handleEmail(e, contact.email)} 
                      color="blue"
                      showCopy={true}
                    />
                    <ActionRow 
                      icon={<Phone size={14} />} 
                      label="Office Ext" 
                      value={contact.ext} 
                      onClick={(e) => handleDial(e, contact.ext)} 
                      color="indigo"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DetailRow = memo(({ icon, label, value }) => (
  <div className="flex items-start space-x-2 min-w-0">
    <div className="text-gray-400 mt-1 shrink-0">{icon}</div>
    <div className="min-w-0">
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-sm font-medium text-gray-700 dark:text-gray-200 leading-relaxed break-words">{value || 'N/A'}</p>
    </div>
  </div>
));

const ActionRow = memo(({ icon, label, value, onClick, color, showCopy }) => {
  const colorMap = {
    blue: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
    indigo: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20',
  };

  const showSnackbar = useSnackbar();

  const handleTap = useCallback((e) => {
    e.stopPropagation();
    onClick(e);
  }, [onClick]);

  const handleCopy = useCallback((e) => {
    e.stopPropagation();
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      showSnackbar(`${label} copied`);
    });
  }, [value, label, showSnackbar]);

  const tapHandlers = useTap(handleTap);
  const copyHandlers = useTap(handleCopy);

  return (
    <div className="flex items-start space-x-3 min-w-0">
      <div className={`p-1.5 rounded-lg ${colorMap[color]} flex-shrink-0 mt-0.5`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">{label}</p>
        <div className="flex items-center space-x-2">
          <div 
            className="min-w-0 cursor-pointer active:opacity-60 transition-opacity"
            {...tapHandlers}
          >
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 break-words underline underline-offset-4 decoration-blue-500/30">
              {value || 'N/A'}
            </p>
          </div>
          {showCopy && value && value !== 'N/A' && (
            <button 
              {...copyHandlers}
              className="p-1 -ml-1 text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400 transition-colors active:scale-90 flex-shrink-0"
            >
              <Copy size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

export default memo(ContactCard);
