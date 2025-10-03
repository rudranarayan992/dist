import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EmailList from './components/EmailList';
import EmailView from './components/EmailView';
import ComposeModal from './components/ComposeModal';
import GoogleAccount from './components/GoogleAccount';
import SidePanel from './components/SidePanel';
import { Email, EmailData } from './types/Email';
import { mockEmails } from './data/mockEmails';

function App() {
  const [selectedLabel, setSelectedLabel] = useState('inbox');
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [viewingEmail, setViewingEmail] = useState<Email | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [emailData, setEmailData] = useState<EmailData>(mockEmails);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [replyTo, setReplyTo] = useState<{ sender: string; subject: string } | undefined>();
  const [showGoogleAccount, setShowGoogleAccount] = useState(false);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  const currentEmails = useMemo(() => {
    let emails = emailData[selectedLabel] || [];
    
    // Handle special labels
    if (selectedLabel === 'starred') {
      emails = Object.values(emailData).flat().filter(email => email.isStarred);
    } else if (selectedLabel === 'work') {
      emails = Object.values(emailData).flat().filter(email => email.labels.includes('work'));
    } else if (selectedLabel === 'personal') {
      emails = Object.values(emailData).flat().filter(email => email.labels.includes('personal'));
    } else if (selectedLabel === 'important') {
      emails = Object.values(emailData).flat().filter(email => email.labels.includes('important'));
    }
    
    // Apply search filter
    if (searchQuery) {
      emails = emails.filter(email =>
        email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Sort by date (newest first)
    return emails.sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [emailData, selectedLabel, searchQuery]);

  const unreadCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.keys(emailData).forEach(label => {
      counts[label] = emailData[label].filter(email => !email.isRead).length;
    });
    
    // Calculate counts for special labels
    const allEmails = Object.values(emailData).flat();
    counts.starred = allEmails.filter(email => email.isStarred && !email.isRead).length;
    counts.work = allEmails.filter(email => email.labels.includes('work') && !email.isRead).length;
    counts.personal = allEmails.filter(email => email.labels.includes('personal') && !email.isRead).length;
    counts.important = allEmails.filter(email => email.labels.includes('important') && !email.isRead).length;
    
    return counts;
  }, [emailData]);

  const handleEmailSelect = (emailId: string) => {
    setSelectedEmails(prev => 
      prev.includes(emailId) 
        ? prev.filter(id => id !== emailId)
        : [...prev, emailId]
    );
  };

  const handleEmailClick = (email: Email) => {
    // Mark as read when opening
    if (!email.isRead) {
      setEmailData(prev => ({
        ...prev,
        [selectedLabel]: prev[selectedLabel].map(e =>
          e.id === email.id ? { ...e, isRead: true } : e
        ),
      }));
    }
    setViewingEmail(email);
  };

  const handleStarClick = (emailId: string) => {
    setEmailData(prev => ({
      ...prev,
      [selectedLabel]: prev[selectedLabel].map(email =>
        email.id === emailId 
          ? { ...email, isStarred: !email.isStarred }
          : email
      ),
    }));
  };

  const handleArchiveClick = (emailId: string) => {
    const email = currentEmails.find(e => e.id === emailId);
    if (email && selectedLabel !== 'archive') {
      setEmailData(prev => ({
        ...prev,
        [selectedLabel]: prev[selectedLabel].filter(e => e.id !== emailId),
        archive: [...prev.archive, email],
      }));
    }
    if (viewingEmail?.id === emailId) {
      setViewingEmail(null);
    }
  };

  const handleDeleteClick = (emailId: string) => {
    const email = currentEmails.find(e => e.id === emailId);
    if (email && selectedLabel !== 'trash') {
      setEmailData(prev => ({
        ...prev,
        [selectedLabel]: prev[selectedLabel].filter(e => e.id !== emailId),
        trash: [...prev.trash, email],
      }));
    }
    if (viewingEmail?.id === emailId) {
      setViewingEmail(null);
    }
  };

  const handleSendEmail = (emailData: { to: string; subject: string; content: string }) => {
    const newEmail: Email = {
      id: String(Date.now()),
      sender: 'You',
      subject: emailData.subject,
      preview: emailData.content.slice(0, 120) || 'Sent from demo compose',
      content: emailData.content,
      date: new Date(),
      isRead: false,
      isStarred: false,
      labels: [],
    };

    setEmailData(prev => ({
      ...prev,
      inbox: [newEmail, ...prev.inbox],
    }));
  };

  const handleReply = (email: Email) => {
    setReplyTo({ sender: email.sender, subject: email.subject });
    setIsComposeOpen(true);
  };

  const handleComposeClose = () => {
    setIsComposeOpen(false);
    setReplyTo(undefined);
  };

  if (showGoogleAccount) {
    return <GoogleAccount onBack={() => setShowGoogleAccount(false)} />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header 
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        onSearch={setSearchQuery}
        onManageAccount={() => setShowGoogleAccount(true)}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform fixed lg:relative z-30 h-full`}>
          <Sidebar
            selectedLabel={selectedLabel}
            onLabelSelect={(label) => {
              setSelectedLabel(label);
              setViewingEmail(null);
              setSelectedEmails([]);
              setIsSidebarOpen(false);
            }}
            onComposeClick={() => setIsComposeOpen(true)}
            unreadCounts={unreadCounts}
          />
        </div>
        
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <div className="flex-1 flex overflow-hidden pr-12">
          {viewingEmail ? (
            <EmailView
              email={viewingEmail}
              onBack={() => setViewingEmail(null)}
              onStarClick={handleStarClick}
              onArchiveClick={handleArchiveClick}
              onDeleteClick={handleDeleteClick}
              onReply={handleReply}
            />
          ) : (
            <EmailList
              emails={currentEmails}
              selectedEmails={selectedEmails}
              onEmailSelect={handleEmailSelect}
              onEmailClick={handleEmailClick}
              onStarClick={handleStarClick}
              onArchiveClick={handleArchiveClick}
              onDeleteClick={handleDeleteClick}
            />
          )}
        </div>
      </div>

      <ComposeModal
        isOpen={isComposeOpen}
        onClose={handleComposeClose}
        onSend={handleSendEmail}
        replyTo={replyTo}
      />

      <SidePanel 
        isOpen={isSidePanelOpen}
        onToggle={() => setIsSidePanelOpen(!isSidePanelOpen)}
      />
    </div>
  );
}

export default App;