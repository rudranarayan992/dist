import React from 'react';
import { 
  Inbox, 
  Star, 
  Send, 
  FileText, 
  Trash2, 
  Archive, 
  Mail,
  Settings,
  Plus,
  Clock,
  Tag,
  FolderOpen
} from 'lucide-react';

interface SidebarProps {
  selectedLabel: string;
  onLabelSelect: (label: string) => void;
  onComposeClick: () => void;
  unreadCounts: Record<string, number>;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  selectedLabel, 
  onLabelSelect, 
  onComposeClick,
  unreadCounts 
}) => {
  const mainLabels = [
    { id: 'inbox', name: 'Inbox', icon: Inbox, count: unreadCounts.inbox || 500 },
    { id: 'starred', name: 'Starred', icon: Star, count: 0 },
    { id: 'snoozed', name: 'Snoozed', icon: Clock, count: 0 },
    { id: 'sent', name: 'Sent', icon: Send, count: 0 },
    { id: 'drafts', name: 'Drafts', icon: FileText, count: 1 },
    { id: 'categories', name: 'Categories', icon: Tag, count: 0 },
    { id: 'all', name: 'All Mail', icon: Mail, count: 0 },
    { id: 'trash', name: 'Trash', icon: Trash2, count: 0 },
  ];

  return (
    <aside className="w-64 border-r border-gray-200 p-3 hidden md:block bg-white">
      <button
        onClick={onComposeClick}
        className="w-full flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-4 py-2 shadow transition-colors"
      >
        <Plus size={20} />
        Compose
      </button>

      <nav className="mt-3 pr-1 overflow-auto h-[calc(100%-48px)]">
        <div className="space-y-1">
          {mainLabels.map((label) => {
            const IconComponent = label.icon;
            const isSelected = selectedLabel === label.id;
            return (
              <button
                key={label.id}
                onClick={() => onLabelSelect(label.id)}
                className={`w-full flex items-center justify-between rounded-2xl px-3 py-2 text-left transition-colors text-sm ${
                  isSelected
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent size={20} className={isSelected ? 'text-blue-600' : 'text-gray-600'} />
                  <span>{label.name}</span>
                </div>
                {label.count > 0 && (
                  <span className="text-xs text-gray-600">
                    {label.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;