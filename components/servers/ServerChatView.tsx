import React, { useContext } from 'react';
import type { Channel, Server } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { HashIcon, SendIcon } from '../icons/Icon';

interface ServerChatViewProps {
  channel: Channel;
  server: Server;
}

const ChatMessage: React.FC<{ message: any }> = ({ message }) => {
    const { users } = useContext(AppContext);
    const author = users.find(u => u.id === message.userId);

    if (!author) return null;

    return (
        <div className="flex items-start space-x-4 p-4 hover:bg-secondary/50">
            <img src={author.avatarUrl} alt={author.name} className="w-10 h-10 rounded-full"/>
            <div>
                <div className="flex items-baseline space-x-2">
                    <p className="font-semibold text-text-primary">{author.name}</p>
                    <p className="text-xs text-text-secondary">{message.timestamp}</p>
                </div>
                <p className="text-text-primary">{message.text}</p>
            </div>
        </div>
    )
}

export const ServerChatView: React.FC<ServerChatViewProps> = ({ channel }) => {
    return (
        <div className="flex-1 flex flex-col bg-primary">
            <header className="h-16 flex-shrink-0 flex items-center px-4 border-b border-border-color shadow-sm">
                <HashIcon className="w-6 h-6 text-text-secondary" />
                <h2 className="ml-2 font-semibold text-lg text-text-primary">{channel.name}</h2>
            </header>
            <div className="flex-1 overflow-y-auto">
                {channel.messages?.map(msg => <ChatMessage key={msg.id} message={msg} />)}
            </div>
            <div className="p-4 bg-primary border-t border-border-color">
                <div className="relative">
                <input
                    type="text"
                    placeholder={`Message #${channel.name}`}
                    className="w-full bg-secondary border border-border-color rounded-lg py-3 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-text-secondary hover:text-accent">
                    <SendIcon className="w-5 h-5" />
                </button>
                </div>
            </div>
        </div>
    );
};