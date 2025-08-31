import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { ServerList } from '../servers/ServerList';
import { ChannelList } from '../servers/ChannelList';
import { ServerChatView } from '../servers/ServerChatView';
import { VoiceChannelView } from '../servers/VoiceChannelView';
import type { Server, Channel } from '../../types';


export const ServersView: React.FC = () => {
    const { servers } = useContext(AppContext);
    const [selectedServerId, setSelectedServerId] = useState<string | null>(servers[0]?.id || null);
    
    const selectedServer = servers.find(s => s.id === selectedServerId);
    
    const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);

    useEffect(() => {
        // When server changes, select its first channel by default
        if (selectedServer) {
            setSelectedChannelId(selectedServer.channels[0]?.id || null);
        }
    }, [selectedServerId, servers]);

    const handleSelectServer = (serverId: string) => {
        setSelectedServerId(serverId);
    };
    
    const selectedChannel = selectedServer?.channels.find(c => c.id === selectedChannelId);

    return (
        <div className="flex h-full bg-primary text-text-primary">
            <ServerList servers={servers} selectedServerId={selectedServerId} onSelectServer={handleSelectServer} />
            {selectedServer ? (
                <ChannelList server={selectedServer} selectedChannelId={selectedChannelId} onSelectChannel={setSelectedChannelId} />
            ) : (
                <div className="w-60 bg-secondary flex-shrink-0"></div>
            )}
            <main className="flex-1 flex flex-col bg-primary">
                {selectedChannel?.type === 'text' && selectedChannel && selectedServer && (
                    <ServerChatView key={selectedChannel.id} channel={selectedChannel} server={selectedServer} />
                )}
                {selectedChannel?.type === 'voice' && selectedChannel && (
                    <VoiceChannelView key={selectedChannel.id} channel={selectedChannel} />
                )}
                {!selectedServer && (
                     <div className="flex-1 flex items-center justify-center text-text-secondary">
                        <p>Select a server to get started.</p>
                    </div>
                )}
                {selectedServer && !selectedChannel && (
                     <div className="flex-1 flex items-center justify-center text-text-secondary">
                        <p>Select a channel to begin.</p>
                    </div>
                )}
            </main>
        </div>
    );
};