import React, { useContext } from 'react';
import type { Notification } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { HeartIcon, MessageCircleIcon, UsersIcon, MessageSquareIcon } from '../icons/Icon';

interface NotificationItemProps {
    notification: Notification;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification }) => {
    const { users } = useContext(AppContext);
    const user = users.find(u => u.id === notification.userId);

    const getNotificationContent = () => {
        if (!user) return null;
        const userName = <strong className="font-semibold text-text-primary mr-1">{user.name}</strong>;

        switch (notification.type) {
            case 'like':
                return <><p className="truncate">{userName} liked your post.</p></>;
            case 'comment':
                return <><p className="truncate">{userName} commented on your post.</p></>;
            case 'message':
                return <><p className="truncate">{userName} sent you a message.</p></>;
            case 'connection':
                return <><p className="truncate">{userName} wants to connect with you.</p></>;
            default:
                return null;
        }
    };

    const getNotificationIcon = () => {
        switch (notification.type) {
            case 'like': return <HeartIcon className="w-5 h-5 text-red-500"/>;
            case 'comment': return <MessageCircleIcon className="w-5 h-5 text-accent"/>;
            case 'message': return <MessageSquareIcon className="w-5 h-5 text-green-500"/>;
            case 'connection': return <UsersIcon className="w-5 h-5 text-purple-500"/>;
            default: return null;
        }
    }
    
    if (!user) return null;

    return (
        <div className="flex items-start p-3 hover:bg-primary border-b border-border-color last:border-b-0 cursor-pointer">
            <div className="relative">
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                <div className="absolute -bottom-1 -right-1 bg-secondary rounded-full p-0.5">
                    {getNotificationIcon()}
                </div>
            </div>
            <div className="ml-3 flex-1 text-sm text-text-secondary overflow-hidden">
                <div className="flex items-center">{getNotificationContent()}</div>
                <p className="mt-1 text-xs">{notification.timestamp}</p>
            </div>
            {!notification.read && <div className="w-2.5 h-2.5 bg-accent rounded-full self-center ml-2 flex-shrink-0"></div>}
        </div>
    );
};
