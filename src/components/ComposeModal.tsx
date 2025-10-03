import React, { useState } from 'react';
import { X, Minimize2, Send, Paperclip, Link, Smile, Trash2 } from 'lucide-react';

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (email: { to: string; subject: string; content: string }) => void;
  replyTo?: { sender: string; subject: string };
}

const ComposeModal: React.FC<ComposeModalProps> = ({
  isOpen,
  onClose,
  onSend,
  replyTo,
}) => {
  const [to, setTo] = useState(replyTo?.sender || '');
  const [subject, setSubject] = useState(replyTo ? `Re: ${replyTo.subject}` : '');
  const [content, setContent] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);

  const handleSend = () => {
    if (!to.trim()) {
      alert('Please add a recipient');
      return;
    }
    
    const emailData = {
      to: to.trim(),
      subject: subject.trim() || '(no subject)',
      content: content.trim() || 'Sent from demo compose'
    };
    
    onSend(emailData);
    setTo('');
    setSubject('');
    setContent('');
    onClose();
  };

  const handleTrashDraft = () => {
    setTo('');
    setSubject('');
    setContent('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-35 z-50 flex items-end justify-end p-6">
      <div className="w-[36rem] max-w-[95vw] bg-white rounded-xl shadow-2xl border border-gray-200">
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
          <div className="font-medium">New Message</div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <Minimize2 size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <label className="w-16 text-sm text-gray-600">To</label>
                <input
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring focus:ring-blue-100 focus:border-blue-500"
                  placeholder="recipient@example.com"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="w-16 text-sm text-gray-600">Subject</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring focus:ring-blue-100 focus:border-blue-500"
                  placeholder="Subject"
                />
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring focus:ring-blue-100 focus:border-blue-500 resize-none"
                placeholder="Message"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSend}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors"
                >
                  Send
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Paperclip size={16} />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Link size={16} />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Smile size={16} />
                </button>
              </div>
              <button
                onClick={handleTrashDraft}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ComposeModal;