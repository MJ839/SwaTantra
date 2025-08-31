import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

interface RightSidebarProps {
  setActiveView: (view: string, userId: string) => void;
}


export const RightSidebar: React.FC<RightSidebarProps> = ({setActiveView}) => {
  const { users, currentUser } = useContext(AppContext);

  const suggestedUsers = users.filter(user => user.id !== currentUser?.id).slice(0, 3);

  return (
    <aside className="w-80 bg-secondary flex-shrink-0 p-6 border-l border-border-color hidden lg:block">
      <div className="bg-primary rounded-lg p-4">
        <h3 className="font-semibold text-lg text-text-primary mb-4">Who to connect with</h3>
        <ul className="space-y-4">
          {suggestedUsers.map(user => (
            <li key={user.id} className="flex items-center justify-between">
              <button
                className="flex items-center text-left group flex-1 mr-2 focus:outline-none"
                onClick={() => setActiveView('profile', user.id)}
              >
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full transition-transform duration-200 group-hover:scale-105 flex-shrink-0" />
                <div className="ml-3 overflow-hidden">
                  <p className="font-semibold text-sm text-text-primary group-hover:underline truncate">{user.name}</p>
                  <p className="text-xs text-text-secondary truncate">{user.headline.substring(0, 30)}</p>
                </div>
              </button>
              <button className="px-3 py-1 text-sm bg-accent text-accent-text rounded-full hover:bg-accent-hover transition-colors flex-shrink-0">
                Connect
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};