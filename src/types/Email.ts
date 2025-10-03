export interface Email {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  content: string;
  date: Date;
  isRead: boolean;
  isStarred: boolean;
  labels: string[];
  attachments?: string[];
}

export interface EmailData {
  inbox: Email[];
  sent: Email[];
  drafts: Email[];
  starred: Email[];
  archive: Email[];
  trash: Email[];
  [key: string]: Email[];
}