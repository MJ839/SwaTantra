import React from 'react';
import type { Server } from '../../types';

interface ServerListProps {
  servers: Server[];
  selectedServerId: string | null;
  onSelectServer: (id: string) => void;
}

export const ServerList: React.FC<ServerListProps> = ({ servers, selectedServerId, onSelectServer }) => {
  return (
    <div className="w-16 bg-primary flex-shrink-0 flex flex-col items-center py-3 space-y-3">
      {servers.map(server => (
        <div key={server.id} className="relative group">
          <button
            onClick={() => onSelectServer(server.id)}
            className={`
              w-12 h-12 rounded-full flex items-center justify-center overflow-hidden
              transition-all duration-200 ease-in-out
              ${selectedServerId === server.id
                ? 'bg-accent rounded-2xl'
                : 'bg-secondary rounded-full group-hover:bg-accent group-hover:rounded-2xl'
              }
            `}
          >
            <img src={server.iconUrl} alt={server.name} className="w-full h-full object-cover" />
          </button>
        </div>
      ))}
    </div>
  );
};
