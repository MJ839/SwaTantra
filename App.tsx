import React, { useState, useMemo, useContext, useEffect } from 'react';
import { SidebarLeft } from './components/layout/SidebarLeft';
import { RightSidebar } from './components/layout/RightSidebar';
import { FeedView } from './components/views/FeedView';
import { ChatView } from './components/views/ChatView';
import { ProfileView } from './components/views/ProfileView';
import { Header } from './components/layout/Header';
import { ServersView } from './components/views/ServersView';
import { AppContext } from './contexts/AppContext';
import { mockUsers, mockPosts, mockConversations, mockCurrentUser, mockNotifications, mockServers } from './constants';
import type { User, Post, Conversation, Notification, Server } from './types';
import { UserSettingsModal } from './components/settings/UserSettingsModal';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('feed');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(mockCurrentUser.id);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [theme, setTheme] = useState('default');
  const [isUserSettingsOpen, setIsUserSettingsOpen] = useState(false);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const currentUser = useMemo(() => users.find(u => u.id === mockCurrentUser.id) || null, [users]);

  const updateUser = (updatedUser: User) => {
    setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
  };
  
  const markNotificationsAsRead = () => {
    setNotifications(prevNotifications => 
      prevNotifications.map(n => ({...n, read: true }))
    );
  };

  const contextValue = useMemo(() => ({
    users,
    posts,
    conversations: mockConversations,
    servers: mockServers,
    currentUser,
    notifications,
    addPost: (post: Post) => {
      setPosts(prevPosts => [post, ...prevPosts]);
    },
    markNotificationsAsRead,
    updateUser,
    theme,
    setTheme,
    isUserSettingsOpen,
    openUserSettings: () => setIsUserSettingsOpen(true),
    closeUserSettings: () => setIsUserSettingsOpen(false),
  }), [users, posts, notifications, currentUser, theme, isUserSettingsOpen]);
  
  const handleSetView = (view: string, userId?: string) => {
    setActiveView(view);
    if(userId) {
      setSelectedUserId(userId);
    } else {
      setSelectedUserId(mockCurrentUser.id);
    }
  }

  const renderView = () => {
    const user = users.find(u => u.id === selectedUserId);

    switch (activeView) {
      case 'feed':
        return <FeedView />;
      case 'chat':
        return <ChatView />;
      case 'profile':
        return user ? <ProfileView key={user.id} user={user} setActiveView={handleSetView} /> : <div>User not found</div>;
      case 'servers':
        return <ServersView />;
      default:
        return <FeedView />;
    }
  };

  const showRightSidebar = activeView === 'feed' || activeView === 'profile';

  return (
    <AppContext.Provider value={contextValue}>
      <div className="flex h-screen w-full font-sans">
        <SidebarLeft setActiveView={handleSetView} />
        <main className="flex-1 flex flex-col h-screen overflow-hidden">
           {activeView !== 'servers' && <Header />}
          <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-secondary">
              {renderView()}
            </div>
            {showRightSidebar && <RightSidebar setActiveView={handleSetView} />}
          </div>
        </main>
      </div>
      {isUserSettingsOpen && <UserSettingsModal />}
    </AppContext.Provider>
  );
};

export default App;