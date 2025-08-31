import React from 'react';
import type { Server } from '../../types';
import { HashIcon, Volume2Icon } from '../icons/Icon';

interface ChannelListProps {
  server: Server;
  selectedChannelId: string | null;
  onSelectChannel: (id: string) => void;
}

const ChannelCategory: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="px-2 mt-4">
        <h3 className="text-xs font-bold uppercase text-text-secondary tracking-wider mb-1">{title}</h3>
        <div className="space-y-0.5">
            {children}
        </div>
    </div>
);

const ChannelLink: React.FC<{
    name: string;
    icon: React.ReactNode;
    isSelected: boolean;
    onClick: () => void;
}> = ({ name, icon, isSelected, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center w-full p-2 rounded-md group ${isSelected ? 'bg-accent/20 text-text-primary' : 'text-text-secondary hover:bg-accent/10 hover:text-text-primary'}`}
    >
        {icon}
        <span className="ml-2 font-medium">{name}</span>
    </button>
);


export const ChannelList: React.FC<ChannelListProps> = ({ server, selectedChannelId, onSelectChannel }) => {
    const textChannels = server.channels.filter(c => c.type === 'text');
    const voiceChannels = server.channels.filter(c => c.type === 'voice');

    return (
        <div className="w-60 bg-secondary flex-shrink-0 flex flex-col border-r border-border-color">
            <header className="h-16 flex items-center px-4 font-bold text-lg border-b border-border-color shadow-sm">
                {server.name}
            </header>
            <div className="flex-1 overflow-y-auto pt-2">
                {textChannels.length > 0 && (
                    <ChannelCategory title="Text Channels">
                        {textChannels.map(channel => (
                            <ChannelLink 
                                key={channel.id}
                                name={channel.name}
                                isSelected={channel.id === selectedChannelId}
                                onClick={() => onSelectChannel(channel.id)}
                                icon={<HashIcon className="w-5 h-5 text-text-secondary" />}
                            />
                        ))}
                    </ChannelCategory>
                )}
                 {voiceChannels.length > 0 && (
                    <ChannelCategory title="Voice Channels">
                        {voiceChannels.map(channel => (
                             <ChannelLink 
                                key={channel.id}
                                name={channel.name}
                                isSelected={channel.id === selectedChannelId}
                                onClick={() => onSelectChannel(channel.id)}
                                icon={<Volume2Icon className="w-5 h-5 text-text-secondary" />}
                            />
                        ))}
                    </ChannelCategory>
                )}
            </div>
        </div>
    );
};
