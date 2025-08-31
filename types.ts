export interface LifeProfile {
  bannerUrl: string;
  personalBio: string;
  gallery: string[];
  interests: string[];
}

export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  headline: string;
  bio: string;
  location: string;
  connections: number;
  connectionIds?: string[];
  skills: string[];
  experience: Experience[];
  lifeProfile?: LifeProfile;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  logoUrl: string;
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  imageUrl?: string;
  caption: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  messages: Message[];
}

export type NotificationType = 'like' | 'comment' | 'message' | 'connection';

export interface Notification {
  id: string;
  type: NotificationType;
  userId: string; // ID of the user who triggered the notification
  postId?: string; // Relevant for likes and comments
  read: boolean;
  timestamp: string;
}

export interface ChannelMessage {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  messages?: ChannelMessage[];
}

export interface Server {
  id: string;
  name: string;
  iconUrl: string;
  channels: Channel[];
  memberIds: string[];
}