import React, { useContext, useState } from 'react';
import type { Conversation } from '../../types';
import { AppContext } from '../../contexts/AppContext';
import { SendIcon, PhoneIcon, VideoIcon } from '../icons/Icon';
import { CallView } from './CallView';

interface ChatWindowProps {
  conversation: Conversation;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ conversation }) => {
  const { users, currentUser } = useContext(AppContext);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callType, setCallType] = useState<'audio' | 'video' | null>(null);

  const participantId = conversation.participantIds.find(id => id !== currentUser?.id);
  const participant = users.find(u => u.id === participantId);

  const startCall = (type: 'audio' | 'video') => {
    setCallType(type);
    setIsCallActive(true);
  };

  const endCall = () => {
    setIsCallActive(false);
    setCallType(null);
  };

  if (!participant || !currentUser) return <div>Participant not found</div>;

  return (
    <>
      <div className="flex-1 flex flex-col bg-primary">
        <header className="flex items-center justify-between p-4 border-b border-border-color bg-secondary">
          <div className="flex items-center">
            <img src={participant.avatarUrl} alt={participant.name} className="w-10 h-10 rounded-full" />
            <div className="ml-3">
              <h3 className="font-semibold text-lg">{participant.name}</h3>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={() => startCall('audio')} className="p-2 rounded-full hover:bg-border-color" aria-label="Start audio call">
                <PhoneIcon className="w-5 h-5 text-text-secondary" />
            </button>
            <button onClick={() => startCall('video')} className="p-2 rounded-full hover:bg-border-color" aria-label="Start video call">
                <VideoIcon className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </header>
        
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {conversation.messages.map(message => {
            const isSentByCurrentUser = message.senderId === currentUser?.id;
            return (
              <div key={message.id} className={`flex items-end gap-2 ${isSentByCurrentUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md p-3 rounded-lg ${isSentByCurrentUser ? 'bg-accent text-accent-text' : 'bg-secondary text-text-primary'}`}>
                  <p>{message.text}</p>
                  <p className={`text-xs mt-1 ${isSentByCurrentUser ? 'text-blue-200' : 'text-text-secondary'}`}>{message.timestamp}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-secondary border-t border-border-color">
          <div className="relative">
            <input
              type="text"
              placeholder="Type a message..."
              className="w-full bg-primary border border-border-color rounded-lg py-3 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-accent hover:bg-accent-hover text-accent-text">
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      {isCallActive && callType && (
          <CallView 
            participant={participant} 
            currentUser={currentUser} 
            callType={callType}
            onEndCall={endCall} 
          />
      )}
    </>
  );
};