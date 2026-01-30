export enum MessageSender {
  User = 'user',
  Bot = 'bot',
  System = 'system'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: Date;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  image: string;
  category: 'Tin nhà trường' | 'Thông báo' | 'Hoạt động';
}

export interface Teacher {
  id: string;
  name: string;
  position: string;
}

export interface NavItem {
  label: string;
  path: string;
  subItems?: { label: string; path: string }[];
}