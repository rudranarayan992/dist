import React, { useState } from 'react';
import { Star, Archive, Trash2, MoreHorizontal, ChevronLeft, ChevronRight, Dumbbell as Label, Clock } from 'lucide-react';
import { Email } from '../types/Email';

interface EmailListProps {
  emails: Email[];
  selectedEmails: string[];
  onEmailSelect: (emailId: string) => void;
  onEmailClick: (email: Email) => void;
  onStarClick: (emailId: string) => void;
  onArchiveClick: (emailId: string) => void;
  onDeleteClick: (emailId: string) => void;
}

const EmailList: React.FC<EmailListProps> = ({
  emails,
  selectedEmails,
  onEmailSelect,
  onEmailClick,
  onStarClick,
  onArchiveClick,
  onDeleteClick,
}) => {
  const [activeTab, setActiveTab] = useState('primary');

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const tabs = [
    { id: 'primary', name: 'Primary', icon: 'inbox', count: 0 },
    { id: 'promotions', name: 'Promotions', icon: 'sell', count: 50 },
    { id: 'social', name: 'Social', icon: 'group', count: 50 },
    { id: 'updates', name: 'Updates', icon: 'info', count: 30 },
  ];

  return (
    <div className="flex-1 bg-white flex flex-col">
      {/* Bulk toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200">
        <div className="flex items-center gap-1">
          <label className="flex items-center gap-1 rounded-xl px-2 py-1 hover:bg-gray-100 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={selectedEmails.length === emails.length && emails.length > 0}
              onChange={(e) => {
                if (e.target.checked) {
                  emails.forEach(email => onEmailSelect(email.id));
                } else {
                  selectedEmails.forEach(id => onEmailSelect(id));
                }
              }}
            />
            <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </label>
          {selectedEmails.length > 0 && (
            <>
              <button
                onClick={() => selectedEmails.forEach(onArchiveClick)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title="Archive"
              >
                <Archive size={16} />
              </button>
              <button
                onClick={() => selectedEmails.forEach(onDeleteClick)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Labels">
                <Label size={16} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Snooze">
                <Clock size={16} />
              </button>
            </>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span>1–50 of 663</span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft size={16} />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative flex items-center gap-10 px-4 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative py-3 text-sm ${
              activeTab === tab.id
                ? 'font-semibold text-blue-600'
                : 'text-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{tab.name}</span>
              {tab.count > 0 && (
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                  {tab.count} new
                </span>
              )}
            </div>
            {activeTab === tab.id && (
              <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-600"></div>
            )}
          </button>
        ))}
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-auto">
        {emails.map((email) => (
          <div
            key={email.id}
            className={`grid grid-cols-[28px_28px_1fr_auto] items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
              selectedEmails.includes(email.id) ? 'bg-blue-50' : ''
            }`}
            onClick={() => onEmailClick(email)}
          >
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={selectedEmails.includes(email.id)}
              onChange={(e) => {
                e.stopPropagation();
                onEmailSelect(email.id);
              }}
            />
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStarClick(email.id);
              }}
              className="hover:bg-gray-200 rounded transition-colors"
            >
              <Star
                size={16}
                className={email.isStarred ? 'text-amber-400 fill-current' : 'text-gray-400'}
              />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`truncate ${!email.isRead ? 'font-medium' : ''}`}>
                  {email.sender}
                </span>
                <span className="truncate text-gray-500">
                  — {email.subject} <span className="text-gray-400">{email.preview}</span>
                </span>
              </div>
            </div>
            
            <div className="text-xs text-gray-500">
              {formatTime(email.date)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmailList;