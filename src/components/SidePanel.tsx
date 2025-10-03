import React, { useState } from 'react';
import { Plus, X, ChevronRight } from 'lucide-react';

interface SidePanelProps {
  isOpen: boolean;
  onToggle: () => void;
}

const SidePanel: React.FC<SidePanelProps> = ({ isOpen, onToggle }) => {
  const [activeApp, setActiveApp] = useState<string | null>(null);

  const apps = [
    {
      id: 'calendar',
      name: 'Calendar',
      icon: null,
      color: 'bg-white',
      description: 'View your schedule'
    },
    {
      id: 'keep',
      name: 'Keep',
      icon: null,
      color: 'bg-white',
      description: 'Take notes'
    },
    {
      id: 'tasks',
      name: 'Tasks',
      icon: null,
      color: 'bg-white',
      description: 'Manage your tasks'
    },
    {
      id: 'contacts',
      name: 'Contacts',
      icon: null,
      color: 'bg-white',
      description: 'Manage contacts'
    }
  ];

  const renderAppIcon = (appId: string) => {
    switch (appId) {
      case 'calendar':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="18" rx="2" fill="#4285F4"/>
            <rect x="3" y="4" width="18" height="6" rx="2" fill="#1A73E8"/>
            <rect x="7" y="2" width="2" height="4" fill="#5F6368"/>
            <rect x="15" y="2" width="2" height="4" fill="#5F6368"/>
            <text x="12" y="17" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">
              {new Date().getDate()}
            </text>
          </svg>
        );
      case 'keep':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1z" fill="#FDD663"/>
            <path d="M12 2C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.2 3-3.3 3-5.7 0-3.9-3.1-7-7-7z" fill="#FBBC04"/>
            <circle cx="12" cy="9" r="2" fill="#F9AB00"/>
          </svg>
        );
      case 'tasks':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="2" fill="#4285F4"/>
            <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <rect x="4" y="4" width="16" height="4" rx="2" fill="#1A73E8"/>
          </svg>
        );
      case 'contacts':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#34A853"/>
            <circle cx="12" cy="9" r="3" fill="white"/>
            <path d="M6.2 18.4c1.1-2.2 3.3-3.7 5.8-3.7s4.7 1.5 5.8 3.7" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        );
      default:
        return null;
    }
  };
  const renderAppContent = () => {
    switch (activeApp) {
      case 'calendar':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Calendar</h3>
              <button
                onClick={() => setActiveApp(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-gray-600 mb-3">Today, December 21</div>
              <div className="border-l-4 border-blue-500 pl-3 py-2">
                <div className="font-medium text-sm">Team Meeting</div>
                <div className="text-xs text-gray-500">2:00 PM - 3:00 PM</div>
              </div>
              <div className="border-l-4 border-green-500 pl-3 py-2">
                <div className="font-medium text-sm">Project Review</div>
                <div className="text-xs text-gray-500">4:00 PM - 5:00 PM</div>
              </div>
              <button className="w-full text-left text-blue-600 text-sm hover:underline">
                View full calendar
              </button>
            </div>
          </div>
        );
      
      case 'keep':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Keep</h3>
              <button
                onClick={() => setActiveApp(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <div className="font-medium text-sm mb-1">Meeting Notes</div>
                <div className="text-xs text-gray-600">Discuss project timeline and deliverables...</div>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <div className="font-medium text-sm mb-1">Shopping List</div>
                <div className="text-xs text-gray-600">Milk, Bread, Eggs, Coffee...</div>
              </div>
              <button className="w-full text-left text-blue-600 text-sm hover:underline">
                View all notes
              </button>
            </div>
          </div>
        );
      
      case 'tasks':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Tasks</h3>
              <button
                onClick={() => setActiveApp(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" />
                <span className="text-sm">Review email templates</span>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" />
                <span className="text-sm">Update project documentation</span>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" checked />
                <span className="text-sm line-through text-gray-500">Send weekly report</span>
              </div>
              <button className="w-full text-left text-blue-600 text-sm hover:underline">
                View all tasks
              </button>
            </div>
          </div>
        );
      
      case 'contacts':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Contacts</h3>
              <button
                onClick={() => setActiveApp(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                <img 
                  src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-gray-200"
                />
                <div>
                  <div className="text-sm font-medium">Vinoj George</div>
                  <div className="text-xs text-gray-500">vinojkgeorge@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                <img 
                  src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-gray-200"
                />
                <div>
                  <div className="text-sm font-medium">Vinoj George</div>
                  <div className="text-xs text-gray-500">vinojkgeorge@gmail.com</div>
                </div>
              </div>
              <button className="w-full text-left text-blue-600 text-sm hover:underline">
                View all contacts
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <>
      {/* Side Panel Toggle Icons */}
      <div className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-12 bg-gray-50 border-l border-gray-200 flex flex-col items-center py-4 gap-2 z-40">
        {apps.map((app) => {
          return (
            <button
              key={app.id}
              onClick={() => {
                if (activeApp === app.id) {
                  setActiveApp(null);
                } else {
                  setActiveApp(app.id);
                  if (!isOpen) onToggle();
                }
              }}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-200 ${
                activeApp === app.id ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
              }`}
              title={app.description}
            >
              {renderAppIcon(app.id)}
            </button>
          );
        })}
        
        <div className="flex-1" />
        
        <button
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
          title="Get add-ons"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#5F6368"/>
            <path d="M12 8v8M8 12h8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        
        <button
          onClick={onToggle}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-200 ${
            isOpen ? 'text-blue-600 bg-blue-100' : 'text-gray-600'
          }`}
          title={isOpen ? 'Hide side panel' : 'Show side panel'}
        >
          <ChevronRight size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Side Panel Content */}
      <div className={`fixed right-12 top-16 h-[calc(100vh-4rem)] w-80 bg-white border-l border-gray-200 shadow-lg transform transition-transform duration-300 z-30 ${
        isOpen && activeApp ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {activeApp && renderAppContent()}
      </div>

      {/* Overlay for mobile */}
      {isOpen && activeApp && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-20 lg:hidden"
          onClick={() => {
            setActiveApp(null);
            onToggle();
          }}
        />
      )}
    </>
  );
};

export default SidePanel;