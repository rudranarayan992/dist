import React from 'react';
import { ArrowLeft, Star, Archive, Trash2, Reply, ReplyAll, Forward, MoreHorizontal, Printer as Print } from 'lucide-react';
import { Email } from '../types/Email';

interface EmailViewProps {
  email: Email;
  onBack: () => void;
  onStarClick: (emailId: string) => void;
  onArchiveClick: (emailId: string) => void;
  onDeleteClick: (emailId: string) => void;
  onReply: (email: Email) => void;
}

const EmailView: React.FC<EmailViewProps> = ({
  email,
  onBack,
  onStarClick,
  onArchiveClick,
  onDeleteClick,
  onReply,
}) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }) + ' at ' + date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex-1 bg-white flex flex-col">
      <div className="border-b border-gray-200 p-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onArchiveClick(email.id)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Archive"
          >
            <Archive size={16} />
          </button>
          <button
            onClick={() => onDeleteClick(email.id)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
          <button
            onClick={() => onStarClick(email.id)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Star
              size={16}
              className={email.isStarred ? 'text-yellow-400 fill-current' : 'text-gray-400'}
            />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Print size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-normal text-gray-900 mb-4">{email.subject}</h1>
            
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img 
                  src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                  alt="Profile"
                  className="w-10 h-10 rounded-full border border-gray-200"
                />
                <div>
                  <div className="font-medium text-gray-900">{email.sender}</div>
                  <div className="text-sm text-gray-500">to me</div>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {formatDate(email.date)}
              </div>
            </div>

            {email.labels.length > 0 && (
              <div className="flex gap-2 mb-4">
                {email.labels.map((label, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700"
                  >
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="prose max-w-none mb-8">
            <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {email.content}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
            <button
              onClick={() => onReply(email)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Reply size={16} />
              Reply
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <ReplyAll size={16} />
              Reply all
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <Forward size={16} />
              Forward
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailView;