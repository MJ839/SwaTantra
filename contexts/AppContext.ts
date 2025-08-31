import { createContext } from 'react';
import type { User, Post, Conversation, Notification, Server } from '../types';

interface AppContextType {
  users: User[];
  posts: Post[];
  conversations: Conversation[];
  servers: Server[];
  currentUser: User | null;
  addPost: (post: Post) => void;
  notifications: Notification[];
  markNotificationsAsRead: () => void;
  updateUser: (user: User) => void;
  theme: string;
  setTheme: (theme: string) => void;
  isUserSettingsOpen: boolean;
  openUserSettings: () => void;
  closeUserSettings: () => void;
}

export const AppContext = createContext<AppContextType>({
  users: [],
  posts: [],
  conversations: [],
  servers: [],
  currentUser: null,
  addPost: () => {},
  notifications: [],
  markNotificationsAsRead: () => {},
  updateUser: () => {},
  theme: 'default',
  setTheme: () => {},
  isUserSettingsOpen: false,
  openUserSettings: () => {},
  closeUserSettings: () => {},
});