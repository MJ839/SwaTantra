
import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

interface ConversationListProps {
  selectedConversationId: string | null;
  setSelectedConversationId: (id: string) => void;
}

export const ConversationList: React.FC<ConversationListProps> = ({ selectedConversationId, setSelectedConversationId }) => {
  const { conversations, users, currentUser } = useContext(AppContext);

  const getConversationDetails = (convo: any) => {
    const participantId = convo.participantIds.find((id: string) => id !== currentUser?.id);
    const participant = users.find(u => u.id === participantId);
    const lastMessage = convo.messages[convo.messages.length - 1];
    return { participant, lastMessage };
  };

  return (
    <aside className="w-96 bg-secondary border-r border-border-color flex flex-col">
      <div className="p-4 border-b border-border-color">
        <h2 className="text-xl font-bold">Messages</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {conversations.map(convo => {
          const { participant, lastMessage } = getConversationDetails(convo);
          if (!participant) return null;
          
          const isSelected = convo.id === selectedConversationId;

          return (
            <div
              key={convo.id}
              onClick={() => setSelectedConversationId(convo.id)}
              className={`flex items-center p-4 cursor-pointer border-l-4 ${isSelected ? 'bg-primary border-accent' : 'border-transparent hover:bg-primary'}`}
            >
              <img src={participant.avatarUrl} alt={participant.name} className="w-12 h-12 rounded-full" />
              <div className="ml-4 flex-1 overflow-hidden">
                <p className="font-semibold text-text-primary">{participant.name}</p>
                <p className="text-sm text-text-secondary truncate">{lastMessage?.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
