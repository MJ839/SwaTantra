import React, { useContext, useState, useRef, useEffect } from 'react';
import { SearchIcon, BellIcon } from '../icons/Icon';
import { AppContext } from '../../contexts/AppContext';
import { NotificationDropdown } from '../notifications/NotificationDropdown';

export const Header: React.FC = () => {
    const { currentUser, notifications, markNotificationsAsRead } = useContext(AppContext);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleToggleDropdown = () => {
        if (!isDropdownOpen && unreadCount > 0) {
            markNotificationsAsRead();
        }
        setIsDropdownOpen(prev => !prev);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

  return (
    <header className="flex-shrink-0 flex items-center justify-between h-16 px-6 bg-secondary border-b border-border-color">
      <div className="flex items-center">
        {/* Logo can go here */}
      </div>
      <div className="flex-1 max-w-lg mx-4">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search NexusSphere..."
            className="w-full pl-10 pr-4 py-2 bg-primary border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative" ref={containerRef}>
            <button onClick={handleToggleDropdown} className="p-2 rounded-full hover:bg-gray-700 relative">
              <BellIcon className="w-6 h-6 text-text-secondary" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center ring-2 ring-secondary">
                    {unreadCount}
                </span>
              )}
            </button>
            {isDropdownOpen && <NotificationDropdown notifications={notifications} />}
        </div>
        {currentUser && (
            <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full cursor-pointer" />
        )}
      </div>
    </header>
  );
};
