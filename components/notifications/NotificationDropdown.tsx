import React from 'react';
import type { Notification } from '../../types';
import { NotificationItem } from './NotificationItem';

interface NotificationDropdownProps {
    notifications: Notification[];
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ notifications }) => {
    const sortedNotifications = [...notifications].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-secondary rounded-lg shadow-lg border border-border-color z-50">
            <div className="p-3 border-b border-border-color">
                <h3 className="font-semibold text-text-primary">Notifications</h3>
            </div>
            <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-secondary">
                {sortedNotifications.length > 0 ? (
                    <div>
                        {sortedNotifications.map(notification => (
                            <NotificationItem key={notification.id} notification={notification} />
                        ))}
                    </div>
                ) : (
                    <p className="p-4 text-text-secondary text-sm text-center">You're all caught up!</p>
                )}
            </div>
        </div>
    );
};
