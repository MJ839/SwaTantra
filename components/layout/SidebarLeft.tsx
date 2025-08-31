import React, { useContext } from 'react';
import { HomeIcon, MessageSquareIcon, UsersIcon, BriefcaseIcon, SettingsIcon } from '../icons/Icon';
import { AppContext } from '../../contexts/AppContext';

interface SidebarLeftProps {
  setActiveView: (view: string, userId?: string) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="flex items-center w-full px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-border-color rounded-lg transition-colors duration-200">
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </button>
);

export const SidebarLeft: React.FC<SidebarLeftProps> = ({ setActiveView }) => {
  const { conversations, users, currentUser, openUserSettings } = useContext(AppContext);

  const getParticipant = (convo: any) => {
    const participantId = convo.participantIds.find((id: string) => id !== currentUser?.id);
    return users.find(u => u.id === participantId);
  }

  const handleProfileClick = () => {
    if (currentUser?.id) {
        setActiveView('profile', currentUser.id);
    }
  }

  return (
    <aside className="w-72 bg-secondary flex-shrink-0 p-4 border-r border-border-color flex flex-col">
      <div className="flex items-center h-16 px-2">
        <h1 className="text-2xl font-bold text-text-primary">NexusSphere</h1>
      </div>
      <nav className="mt-6 space-y-2">
        <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Home" onClick={() => setActiveView('feed')} />
        <NavItem icon={<MessageSquareIcon className="w-6 h-6" />} label="Messages" onClick={() => setActiveView('chat')} />
        <NavItem icon={<UsersIcon className="w-6 h-6" />} label="Servers" onClick={() => setActiveView('servers')} />
        <NavItem icon={<BriefcaseIcon className="w-6 h-6" />} label="Profile" onClick={handleProfileClick} />
      </nav>
      <div className="mt-8 pt-4 border-t border-border-color flex-1 overflow-y-auto">
        <h2 className="px-4 text-sm font-semibold text-text-secondary tracking-wider uppercase">Direct Messages</h2>
        <ul className="mt-2 space-y-1">
          {conversations.map(convo => {
            const participant = getParticipant(convo);
            if (!participant) return null;
            return (
              <li key={convo.id}>
                <button onClick={() => setActiveView('chat')} className="flex items-center w-full p-2 text-left rounded-md hover:bg-border-color">
                  <img src={participant.avatarUrl} alt={participant.name} className="w-8 h-8 rounded-full" />
                  <span className="ml-3 text-sm font-medium text-text-primary">{participant.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex-shrink-0 pt-4 border-t border-border-color">
        {currentUser && (
            <div className="flex items-center justify-between p-2">
                <div className="flex items-center overflow-hidden">
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                    <div className="ml-3 overflow-hidden">
                        <p className="font-semibold text-sm text-text-primary truncate">{currentUser.name}</p>
                        <p className="text-xs text-text-secondary truncate">@{currentUser.username}</p>
                    </div>
                </div>
                <button onClick={openUserSettings} className="p-2 text-text-secondary rounded-full hover:bg-border-color hover:text-text-primary" aria-label="Open settings">
                    <SettingsIcon className="w-5 h-5" />
                </button>
            </div>
        )}
      </div>
    </aside>
  );
};